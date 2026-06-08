from tkinter import *
from PIL import Image, ImageTk

root = Tk()
root.title("Birthday")
root.geometry("600x500")
root.configure(bg="pink")

# Judul
label = Label(
    root,
    text="🎉 Happy Birthday tellll 🎉\nSemoga sehat dan bahagia selalu!",
    font=("Arial", 18),
    bg="pink",
    fg="white"
)

label.pack(pady=20)

# Membaca gambar
img = Image.open("birthday.jpg")
img = img.resize((300, 200))

foto = ImageTk.PhotoImage(img)

# Menampilkan gambar
gambar = Label(root, image=foto, bg="pink")
gambar.pack(pady=10)

root.mainloop()