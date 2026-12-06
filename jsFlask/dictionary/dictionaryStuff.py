from flask import Flask, request
import json
app = Flask(__name__)

@app.route("/add")
def add_word():
    en = request.args.get("en")
    fi = request.args.get("fi")
    with open("dictionary.json", "r") as file:
        dictionary = json.load(file)
        dictionary.append({ "en": en, "fi": fi })
    with open("dictionary.json", "w") as file:
        json.dump(dictionary, file, indent=4)
    return "hopefully the word was addedd!!"

app.run(host="127.0.0.1", port=3000, use_reloader=True)