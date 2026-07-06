s = input().strip()

numbers = []
temp = ""

for ch in s:
    if ch.isdigit():
        temp += ch
    else:
        if temp:
            numbers.append(temp)
            temp = ""

# Last number check
if temp:
    numbers.append(temp)

max_num = -1

for num in numbers:
    if '9' not in num:
        max_num = max(max_num, int(num))

print(max_num)