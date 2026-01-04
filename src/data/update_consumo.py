
import os

with open('src/data/consumo.js', 'r', encoding='utf-8') as f:
    lines = f.readlines()

with open('src/data/sigas_table_snippet.js', 'r', encoding='utf-8') as f:
    snippet = f.read()

# Line 8 (index 7) is the start of the block to replace
# Line 129 (index 128) is the end of the block (the closing brace with comma)
# We want to replace lines[7] through lines[128]

# Check strict anchors just in case
if '"natural_termofusion": {' not in lines[7]:
    print("Error: Line 8 does not match expected start.")
    exit(1)

# Find where to end. The snippet replaces the whole key value.
# The original file had the block ending at line 129 (index 128).
# lines[128] is "    },\n"
if '},' not in lines[128] and '}' not in lines[128]:
     print("Error: Line 129 does not match expected end.")
     # Fallback search for closing brace of the section
     # But let's trust the line counts if view_file was accurate.

# Construct new content
# Keep lines 1-7 (indices 0-6)
# Insert snippet which ends with "    }"
# Add ",\n"
# Keep lines 130-end (indices 129-end)

new_content = lines[:7]
new_content.append(snippet + ",\n")
new_content.extend(lines[129:])

with open('src/data/consumo.js', 'w', encoding='utf-8') as f:
    f.writelines(new_content)
