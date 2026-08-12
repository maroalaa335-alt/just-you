
      function login() {
        let u = document.getElementById("user").value.toLowerCase();
        let p = document.getElementById("pass").value.toLowerCase();

        if (u == "soso" && p == "1342006") {
          document.getElementById("login").classList.remove("active");
          document.getElementById("heartPage").classList.add("active");
        } else {
          alert("اسم المستخدم أو كلمة المرور غير صحيحة");
        }
      }

      function openLove() {
        music.play();
        document.getElementById("heartPage").classList.remove("active");
        document.getElementById("love").classList.add("active");

        setInterval(createHeart, 120);
      }

      function createHeart() {
        const h = document.createElement("div");

        h.className = "floating";

        h.innerHTML = Math.random() > 0.5 ? "✨❤️" : "Soso";

        h.style.left = Math.random() * 100 + "vw";

        h.style.fontSize = 20 +  Math.random() * 40 + "px";

        h.style.animationDuration = 4 + Math.random() * 4 + "s";

        document.body.appendChild(h);

        setTimeout(() => {
          h.remove();
        }, 8000);
      }
