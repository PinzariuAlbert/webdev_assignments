from flask import Flask, request, send_from_directory, Response
import json

app = Flask(__name__)
@app.route("/")

def serve_home():
    return send_from_directory(app.root_path, "prime.html")

@app.route("/app.js")
def serve_js():
    return send_from_directory(app.root_path, "prime.js")

@app.route("/prime_number")
def prime_number():
    number = int(request.args.get("number"))
    prime = True
    if number < 2:
        prime = False
    else:
        for i in range(2, number):
            if number % i == 0:
                prime = False
                break
    response_data = {
        "Number": number,
        "isPrime": prime
    }
    return response_data
    
app.run(host="127.0.0.1", port=3000, use_reloader=True)