import random

def print_board(b):
    for row in b:
        print("|". join(row))
        print("----------")

def check_winner(b,p):
    for i in range(3):
        if b[i][0] == b[i][1] == b[i][2] == p:
            return True
        if b[0][i] == b[1][i] == b[2][i] == p:
            return True
    
    if b[1][1] == b[2][2] == b[0][0] == p:
        return True
    if b[0][2] == b[1][1] == b[2][0] == p:
        return True
    
    return False

board = [[" "]*3 for i in range(3)]
current = "X"

while True:
    print_board(board)

    if current == "X":
        row = int(input("Enter row: ")) -1
        col = int(input("Enter col: ")) -1 

    else:
        row = random.randint(0,2)
        col = random.randint(0,2)

        while board[row][col] != " ":
               row = random.randint(0,2)
               col = random.randint(0,2)

        print("Computer: ", row+1, col+1)

    if board[row][col] == " ":
        board[row][col] = current

        if check_winner(board, current):
            print(board)
            print(current, "Wins!")
            break

        if all(cell != " " for row in board for cell in row):
            print(board)
            print("Match Draw")
            break

        current = "O" if current == "X" else "X"