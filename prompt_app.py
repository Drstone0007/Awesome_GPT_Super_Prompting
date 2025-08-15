import argparse
import json

def load_data():
    """Loads the prompt data from prompts.json."""
    try:
        with open('prompts.json', 'r', encoding='utf-8') as f:
            return json.load(f)
    except FileNotFoundError:
        print("Error: prompts.json not found. Please make sure the file exists in the same directory.")
        return None
    except json.JSONDecodeError:
        print("Error: Could not decode prompts.json. Please ensure it is a valid JSON file.")
        return None

def list_categories(data):
    """Prints a list of unique categories."""
    categories = sorted(list(set(item['category'] for item in data)))
    print("Available categories:")
    for category in categories:
        print(f"- {category}")

def list_prompts(data, category):
    """Prints a list of prompts in a given category."""
    prompts = [item['name'] for item in data if item['category'] == category]
    if not prompts:
        print(f"No prompts found in category: {category}")
        return

    print(f"Prompts in category '{category}':")
    for prompt in sorted(prompts):
        print(f"- {prompt}")

def show_prompt(data, name):
    """Prints the full text of a specific prompt."""
    for item in data:
        if item['name'] == name:
            print(f"--- Prompt: {name} ---")
            print(item['prompt'])
            return
    print(f"Prompt not found: {name}")

def main():
    parser = argparse.ArgumentParser(description="A CLI tool to manage and view prompts.")
    subparsers = parser.add_subparsers(dest="command", help="Available commands", required=True)

    # list-categories command
    parser_list_categories = subparsers.add_parser("list-categories", help="List all available prompt categories.")

    # list-prompts command
    parser_list_prompts = subparsers.add_parser("list-prompts", help="List all prompts in a given category.")
    parser_list_prompts.add_argument("category", help="The category to list prompts from.")

    # show-prompt command
    parser_show_prompt = subparsers.add_parser("show-prompt", help="Show the content of a specific prompt.")
    parser_show_prompt.add_argument("name", help="The name of the prompt to show.")

    args = parser.parse_args()

    data = load_data()
    if not data:
        return

    if args.command == "list-categories":
        list_categories(data)
    elif args.command == "list-prompts":
        list_prompts(data, args.category)
    elif args.command == "show-prompt":
        show_prompt(data, args.name)

if __name__ == "__main__":
    main()
