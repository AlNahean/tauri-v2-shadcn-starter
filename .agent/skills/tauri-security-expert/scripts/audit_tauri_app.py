import os
import json
import sys

def audit_config():
    errors = []
    config_path = 'src-tauri/tauri.conf.json'
    
    if not os.path.exists(config_path):
        print(f"Error: {config_path} not found.")
        sys.exit(1)

    with open(config_path, 'r') as f:
        config = json.load(f)

    # Check 1: CSP
    csp = config.get('app', {}).get('security', {}).get('csp')
    if not csp:
        errors.append("[CRITICAL] CSP is missing or null.")

    # Check 2: Devtools in production
    if config.get('build', {}).get('devtools') is True:
        errors.append("[WARNING] Devtools enabled. Ensure this is disabled for production.")

    # Check 3: Vite EnvPrefix Leak (CVE-2023-46115)
    if os.path.exists('vite.config.ts'):
        with open('vite.config.ts', 'r') as f:
            content = f.read()
            if "'TAURI_'" in content or '"TAURI_"' in content:
                errors.append("[HIGH] TAURI_ prefix detected in vite.config.ts. Risk of private key leakage.")

    if errors:
        for err in errors:
            print(err)
        sys.exit(1)
    else:
        print("Basic Tauri security scan passed.")
        sys.exit(0)

if __name__ == "__main__":
    audit_config()
