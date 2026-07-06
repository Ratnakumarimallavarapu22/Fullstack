L = int(input())
R = int(input())

count = 0

for num in range(L, R + 1):
    s = str(num)
    if len(s) == len(set(s)):
        count += 1

if count == 0:
    print("NoUnique Number")
else:
    print(count)