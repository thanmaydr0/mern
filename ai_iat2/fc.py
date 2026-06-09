# Forward Chaining
def forward_chaining(rules, facts, goal):

    for condition, result in rules:

        if all(item in facts for item in condition):
            facts.append(result)

    return goal in facts


# Backward Chaining
def backward_chaining(rules, facts, goal):

    if goal in facts:
        return True

    for condition, result in rules:

        if result == goal:

            if all(item in facts for item in condition):
                return True

    return False


rules = [
    (['hair', 'live young'], 'mammal'),
    (['feathers', 'fly'], 'bird')
]


# Forward Chaining Example
facts = ['hair', 'live young']
goal = 'mammal'

if forward_chaining(rules, facts, goal):
    print("The cat is classified as a mammal.")
else:
    print("The cat is not classified as a mammal.")


# Backward Chaining Example
facts = ['feathers', 'fly']
goal = 'bird'

if backward_chaining(rules, facts, goal):
    print("The pigeon is classified as a bird.")
else:
    print("The pigeon is not classified as a bird.")