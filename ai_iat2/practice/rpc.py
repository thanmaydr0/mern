import random

choices = ["rock", "paper", "scissors"]

while True:
    user = input("Enter ur choice(r p s e)").lower()

    if user == exit:
        break

    if user not in choices:
        continue

    computer = random.choice(choices)

    if user == computer:
        print("tie")

    elif (user == "rock" and computer == "scissors") or (user == "paper" and computer == "rock") or (user == "scissors" and computer == "paper"):
        print("You win")

    else:
        print("You lose")
