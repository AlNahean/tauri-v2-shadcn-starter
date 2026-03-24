import os
import json
import sys

def convert_to_bun():
    if not os.path.exists('package.json'):
        print("No package.json found. Creating a Bun-native structure...")
        # (Logic to scaffold the template files below)
        return

    with open('package.json', 'r') as f:
        data = json.load(f)

    # Convert scripts
    if 'scripts' in data:
        for key, value in data['scripts'].items():
            if isinstance(value, str):
                data['scripts'][key] = value.replace('npm run', 'bun run').replace('node', 'bun').replace('vitest', 'bun test')

    with open('package.json', 'w') as f:
        json.dump(data, f, indent=2)
    
    print("package.json updated to use Bun commands.")

if __name__ == "__main__":
    convert_to_bun()
