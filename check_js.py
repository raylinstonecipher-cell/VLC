import re
import ast

with open("index.html", "r") as f:
    content = f.read()

scripts = re.findall(r'<script>(.*?)</script>', content, re.DOTALL)
for i, script in enumerate(scripts):
    try:
        # Note: python ast cannot parse JS. We'll use Esprima if possible, but python doesn't have it natively.
        pass
    except Exception as e:
        print(f"Error in script {i}: {e}")
print("Found", len(scripts), "scripts.")
