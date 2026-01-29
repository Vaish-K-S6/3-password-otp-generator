import random
import string

print("🔐 Password & OTP Generator")

print("\n1. Generate Password")
print("2. Generate OTP")

choice = input("Choose an option (1 or 2): ")

if choice == "1":
    length = int(input("Enter password length: "))

    characters = string.ascii_letters + string.digits + string.punctuation
    password = ""

    for _ in range(length):
        password += random.choice(characters)

    print("Generated Password:", password)

elif choice == "2":
    otp = random.randint(10000, 99999)
    print("Generated OTP:", otp)

else:
    print("Invalid choice")
