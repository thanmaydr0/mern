def fc (rules, facts, goal):
    for condition, result in rules:

        if all(item in facts for item in condition ):
            facts.append(result)
    
    return goal in facts


def bc(rules, facts, goal):
    if goal in facts:
        return True
    
    for condition, result in rules:
        if result == goal:
            if all(item in facts for item in condition):
                return True
    return False


rules = [
    (['hair', 'live young'], 'mammal'), 
    (['feather', 'fly'], 'bird')
]

#fc

facts = ['hair', 'live young']
goal = 'mammal'

if fc(rules, facts, goal):
    print("The cat is classified as a mammal")
else:
    print("The cat is not classified as a mammal")



facts = ['feather', 'fly']
goal = 'bird'

if bc(rules, facts, goal):
    print("The pigeon is classified as a bird")
else:
    print("the pigeon is not classified as a bird")






