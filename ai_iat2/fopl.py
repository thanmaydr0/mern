# Check if two literals are opposite
def opposite(a, b):

    if a.startswith('¬') and a[1:] == b: 
        return True

    if b.startswith('¬') and b[1:] == a:
        return True

    return False


# Resolution Algorithm
def resolution(clauses):

    while True:

        new_clauses = []

        for i in range(len(clauses)):
            for j in range(i + 1, len(clauses)):

                clause1 = clauses[i]
                clause2 = clauses[j]

                for x in clause1:
                    for y in clause2:

                        if opposite(x, y):

                            new_clause = []

                            for item in clause1:
                                if item != x:
                                    new_clause.append(item)

                            for item in clause2:
                                if item != y:
                                    new_clause.append(item)

                            # Empty clause found
                            if len(new_clause) == 0:
                                return True

                            if new_clause not in clauses:
                                new_clauses.append(new_clause)

        if len(new_clauses) == 0:
            return False

        clauses.extend(new_clauses)


# Knowledge Base

clauses = kb = [
    ['¬Student(John)', 'Studies(John)'],
    ['Student(John)'],
    ['¬Studies(John)']
]


# Run Resolution

if resolution(clauses):
    print("Query is entailed: John Studies")
else:
    print("Query is NOT entailed")