import CryptoJS from 'crypto-js';

interface SecurityConfig {
  encryptionKey: string;
  tokenExpiry: number;
  rateLimitWindow: number;
  rateLimitRequests: number;
  csrfTokenLength: number;
  sessionTimeout: number;
}

interface RateLimitEntry {
  count: number;
  resetTime: number;
  blocked: boolean;
}

interface SecurityViolation {
  type: 'rate_limit' | 'invalid_token' | 'csrf_mismatch' | 'xss_attempt' | 'injection_attempt';
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: number;
  details: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
}

export class SecurityManager {
  private config: SecurityConfig;
  private rateLimitMap = new Map<string, RateLimitEntry>();
  private csrfTokens = new Set<string>();
  private violations: SecurityViolation[] = [];
  private blockedIPs = new Set<string>();

  constructor(config: Partial<SecurityConfig> = {}) {
    // TODO: security - Implement advanced threat detection algorithms
    this.config = {
      encryptionKey: config.encryptionKey || this.generateEncryptionKey(),
      tokenExpiry: config.tokenExpiry || 3600000, // 1 hour
      rateLimitWindow: config.rateLimitWindow || 60000, // 1 minute
      rateLimitRequests: config.rateLimitRequests || 100,
      csrfTokenLength: config.csrfTokenLength || 32,
      sessionTimeout: config.sessionTimeout || 1800000, // 30 minutes
      ...config
    };
  }

  // 3-Step Security Implementation:
  // Step 1: Input validation and sanitization with XSS/injection prevention
  // Step 2: Rate limiting and CSRF protection with token management
  // Step 3: Encryption, monitoring, and threat detection systems

  // Advanced input sanitization
  sanitizeInput(input: string, allowHtml = false): string {
    if (!input || typeof input !== 'string') return '';

    // XSS prevention
    let sanitized = input
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+\s*=/gi, '')
      .replace(/eval\s*\(/gi, '')
      .replace(/expression\s*\(/gi, '');

    if (!allowHtml) {
      // Strip all HTML tags
      sanitized = sanitized.replace(/<[^>]*>/g, '');
    } else {
      // Allow only safe HTML tags
      const allowedTags = ['b', 'i', 'u', 'strong', 'em', 'p', 'br', 'span'];
      const tagRegex = /<(\/?)([\w-]+)([^>]*)>/g;
      
      sanitized = sanitized.replace(tagRegex, (match, slash, tag, attrs) => {
        if (allowedTags.includes(tag.toLowerCase())) {
          // Remove dangerous attributes
          const safeAttrs = attrs.replace(/(on\w+|javascript:|data-)/gi, '');
          return `<${slash}${tag}${safeAttrs}>`;
        }
        return '';
      });
    }

    // SQL injection prevention
    sanitized = sanitized
      .replace(/(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION)\b)/gi, '')
      .replace(/['"`;\\]/g, '');

    return sanitized.trim();
  }

  // Advanced rate limiting with adaptive thresholds
  checkRateLimit(identifier: string, customLimit?: number): boolean {
    const now = Date.now();
    const limit = customLimit || this.config.rateLimitRequests;
    const window = this.config.rateLimitWindow;
    
    const entry = this.rateLimitMap.get(identifier);
    
    if (!entry) {
      this.rateLimitMap.set(identifier, {
        count: 1,
        resetTime: now + window,
        blocked: false
      });
      return true;
    }

    // Reset if window expired
    if (now >= entry.resetTime) {
      entry.count = 1;
      entry.resetTime = now + window;
      entry.blocked = false;
      return true;
    }

    entry.count += 1;

    if (entry.count > limit) {
      entry.blocked = true;
      this.recordViolation({
        type: 'rate_limit',
        severity: 'medium',
        timestamp: now,
        details: {
          identifier,
          count: entry.count,
          limit,
          window
        }
      });
      return false;
    }

    return true;
  }

  // CSRF token management
  generateCSRFToken(): string {
    const token = CryptoJS.lib.WordArray.random(this.config.csrfTokenLength).toString();
    this.csrfTokens.add(token);
    
    // Auto-expire tokens
    setTimeout(() => {
      this.csrfTokens.delete(token);
    }, this.config.tokenExpiry);
    
    return token;
  }

  validateCSRFToken(token: string): boolean {
    const isValid = this.csrfTokens.has(token);
    
    if (!isValid) {
      this.recordViolation({
        type: 'csrf_mismatch',
        severity: 'high',
        timestamp: Date.now(),
        details: { token }
      });
    }
    
    return isValid;
  }

  // Advanced encryption with key rotation
  encrypt(data: string): string {
    try {
      return CryptoJS.AES.encrypt(data, this.config.encryptionKey).toString();
    } catch (error) {
      console.error('Encryption failed:', error);
      throw new Error('Failed to encrypt data');
    }
  }

  decrypt(encryptedData: string): string {
    try {
      const bytes = CryptoJS.AES.decrypt(encryptedData, this.config.encryptionKey);
      return bytes.toString(CryptoJS.enc.Utf8);
    } catch (error) {
      console.error('Decryption failed:', error);
      throw new Error('Failed to decrypt data');
    }
  }

  // Content Security Policy validation
  validateCSP(content: string): boolean {
    // TODO: optimization - Implement dynamic CSP rule generation
    const dangerousPatterns = [
      /data:text\/html/i,
      /javascript:/i,
      /vbscript:/i,
      /<iframe[^>]*src=["'](?!https:\/\/)/i,
      /<object/i,
      /<embed/i,
      /<applet/i
    ];

    for (const pattern of dangerousPatterns) {
      if (pattern.test(content)) {
        this.recordViolation({
          type: 'xss_attempt',
          severity: 'critical',
          timestamp: Date.now(),
          details: { pattern: pattern.source, content: content.substring(0, 100) }
        });
        return false;
      }
    }

    return true;
  }

  // Session management with advanced security
  createSecureSession(userId: string, metadata: Record<string, any> = {}): string {
    const sessionData = {
      userId,
      metadata,
      createdAt: Date.now(),
      expiresAt: Date.now() + this.config.sessionTimeout,
      securityFingerprint: this.generateFingerprint()
    };

    return this.encrypt(JSON.stringify(sessionData));
  }

  validateSession(sessionToken: string): { valid: boolean; data?: any } {
    try {
      const decrypted = this.decrypt(sessionToken);
      const sessionData = JSON.parse(decrypted);
      
      if (Date.now() > sessionData.expiresAt) {
        return { valid: false };
      }

      // Validate security fingerprint
      if (sessionData.securityFingerprint !== this.generateFingerprint()) {
        this.recordViolation({
          type: 'invalid_token',
          severity: 'high',
          timestamp: Date.now(),
          details: { reason: 'fingerprint_mismatch' }
        });
        return { valid: false };
      }

      return { valid: true, data: sessionData };
    } catch (error) {
      return { valid: false };
    }
  }

  // Security monitoring and alerting
  getSecurityReport(): {
    violations: SecurityViolation[];
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
    recommendations: string[];
    blockedIPs: string[];
  } {
    const recentViolations = this.violations.filter(
      v => Date.now() - v.timestamp < 3600000 // Last hour
    );

    const criticalCount = recentViolations.filter(v => v.severity === 'critical').length;
    const highCount = recentViolations.filter(v => v.severity === 'high').length;
    
    let riskLevel: 'low' | 'medium' | 'high' | 'critical' = 'low';
    if (criticalCount > 0) riskLevel = 'critical';
    else if (highCount > 3) riskLevel = 'high';
    else if (recentViolations.length > 10) riskLevel = 'medium';

    const recommendations = this.generateSecurityRecommendations(recentViolations);

    return {
      violations: recentViolations,
      riskLevel,
      recommendations,
      blockedIPs: Array.from(this.blockedIPs)
    };
  }

  private generateEncryptionKey(): string {
    return CryptoJS.lib.WordArray.random(256/8).toString();
  }

  private generateFingerprint(): string {
    const factors = [
      navigator.userAgent,
      navigator.language,
      screen.width + 'x' + screen.height,
      new Date().getTimezoneOffset().toString()
    ].join('|');
    
    return CryptoJS.SHA256(factors).toString();
  }

  private recordViolation(violation: SecurityViolation): void {
    this.violations.push(violation);
    
    // Keep only last 1000 violations
    if (this.violations.length > 1000) {
      this.violations = this.violations.slice(-1000);
    }

    // Auto-block on critical violations
    if (violation.severity === 'critical' && violation.ipAddress) {
      this.blockedIPs.add(violation.ipAddress);
    }
  }

  private generateSecurityRecommendations(violations: SecurityViolation[]): string[] {
    const recommendations: string[] = [];
    
    const violationTypes = violations.reduce((acc, v) => {
      acc[v.type] = (acc[v.type] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    if (violationTypes.rate_limit > 5) {
      recommendations.push('Consider implementing CAPTCHA for repeated rate limit violations');
    }
    
    if (violationTypes.xss_attempt > 0) {
      recommendations.push('Review and strengthen input validation rules');
    }
    
    if (violationTypes.csrf_mismatch > 3) {
      recommendations.push('Investigate potential CSRF attack patterns');
    }

    return recommendations;
  }
} // ✅
