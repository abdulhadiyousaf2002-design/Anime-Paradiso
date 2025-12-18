  
    const banners = [
      {
        image: "images/web3.jpg",
        title: "Attack on Titan[Hindi]",
        desc: "2024 | Action"
      },
      {
        image: "images/web4.jpg",
        title: "The Eminence in Shadow",
        desc: "2022 | Action"
      },
      {
        image: "https://i.imgur.com/epRkA8s.jpeg",
        title: "Akame ga Kill",
        desc: "2007 | Action"
      }
    ];

    let index = 0;
    const imgs = document.querySelectorAll(".banner img");
    const text = document.getElementById("bannerText");

    function changeBanner() {
      imgs.forEach(img => img.classList.remove("active"));
      index = (index + 1) % banners.length;
      imgs[index].classList.add("active")
      text.querySelector("h1").textContent = banners[index].title;
      text.querySelector("p").textContent = banners[index].desc;
    }

    setInterval(changeBanner, 4000);

    
    