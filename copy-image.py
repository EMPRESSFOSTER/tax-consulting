import os
import shutil

def copy_images():
    public_dir = os.path.join(os.getcwd(), 'public')
    if not os.path.exists(public_dir):
        os.makedirs(public_dir)
        print(f"Created directory: {public_dir}")

    images = {
        'C:/Users/grace/.gemini/antigravity/brain/a2637605-5cc9-4b61-b85d-df906448498b/uploaded_image_1768253373093.jpg': 'logo.jpg'
    }

    for src, filename in images.items():
        dst = os.path.join(public_dir, filename)
        try:
            shutil.copy2(src, dst)
            print(f"Successfully copied {src} to {dst}")
        except Exception as e:
            print(f"Error copying {src}: {e}")

if __name__ == "__main__":
    copy_images()
