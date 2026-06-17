import os
import glob
import re

directory = "/Users/admin/Desktop/salon-vneet/frontend-uat-check/src"
count = 0

for root, _, files in os.walk(directory):
    for filename in files:
        if filename.endswith(".ts") or filename.endswith(".tsx"):
            filepath = os.path.join(root, filename)
            with open(filepath, 'r') as f:
                content = f.read()
            
            # Pattern 1: || 'http://localhost:8204' -> || ''
            new_content = re.sub(r"\|\|\s*'http://(?:localhost|127\.0\.0\.1):8204'", "|| ''", content)
            
            # Pattern 2: || "http://localhost:8204" -> || ""
            new_content = re.sub(r'\|\|\s*"http://(?:localhost|127\.0\.0\.1):8204"', '|| ""', new_content)
            
            # Pattern 3: Template literals without ||
            # ${process.env.NEXT_PUBLIC_BACKEND_URL}/api... we want to make sure it falls back empty or just rely on the API URL defined without backend url?
            # User specifically mentioned it was hitting local instead of UAT, meaning the fallback was being hit
            
            if new_content != content:
                with open(filepath, 'w') as f:
                    f.write(new_content)
                print(f"Updated {filepath}")
                count += 1

print(f"Total files updated window: {count}")
