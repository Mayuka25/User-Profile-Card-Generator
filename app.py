
from flask import Flask, render_template, request, jsonify
import base64

app = Flask(__name__)

MAX_IMAGE_SIZE = 5 * 1024 * 1024

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/generate", methods=["POST"])
def generate_profile():
    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "success": False,
            "message": "Invalid request."
        }), 400

    name = data.get("name", "").strip()
    profession = data.get("profession", "").strip()
    location = data.get("location", "").strip()
    bio = data.get("bio", "").strip()
    skills = data.get("skills", "").strip()
    theme = data.get("theme", "purple")
    image_data = data.get("image_data", "")

    if not name or not profession or not bio:
        return jsonify({
            "success": False,
            "message": "Name, profession and bio are required."
        }), 400

    if len(name) > 50 or len(profession) > 60 or len(bio) > 250:
        return jsonify({
            "success": False,
            "message": "One or more fields exceed the allowed length."
        }), 400

    if theme not in ["purple", "blue", "dark"]:
        theme = "purple"

    allowed_types = {
        "image/png": "png",
        "image/jpeg": "jpeg",
        "image/webp": "webp"
    }

    if image_data:
        try:
            header, encoded = image_data.split(",", 1)

            mime_type = header.split(";")[0].replace("data:", "")

            if mime_type not in allowed_types:
                raise ValueError("Unsupported image format.")

            decoded_image = base64.b64decode(encoded, validate=True)

            if len(decoded_image) > MAX_IMAGE_SIZE:
                return jsonify({
                    "success": False,
                    "message": "Image must be smaller than 5 MB."
                }), 400

            image_data = (
                f"data:{mime_type};base64,"
                + base64.b64encode(decoded_image).decode("utf-8")
            )

        except (ValueError, TypeError):
            return jsonify({
                "success": False,
                "message": "Invalid image. Please upload a valid image."
            }), 400

    else:
        image_data = (
            "https://ui-avatars.com/api/?name="
            + name.replace(" ", "+")
            + "&background=7c3aed&color=fff&size=256"
        )

    profile = {
        "name": name,
        "profession": profession,
        "location": location or "Location not specified",
        "bio": bio,
        "image_url": image_data,
        "skills": [
            skill.strip()[:30]
            for skill in skills.split(",")
            if skill.strip()
        ][:10],
        "theme": theme
    }

    return jsonify({
        "success": True,
        "message": "Profile generated successfully!",
        "profile": profile
    })


if __name__ == "__main__":
    app.run(debug=True)
