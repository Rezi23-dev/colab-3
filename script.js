function showCards(e) {
let cardContainer = document.getElementById('cardContainer');

for(let i = 0; i < e.length; i++) {
    cardContainer.innerHTML += `
      <div class="card">
            <div style="background-image: url(${e[i].img});" class="top">
                
            </div>
            <div class="bottom">
            <div class="bottomTop">
            <h3>${e[i].title}</h3>
            <h3 class="price">${e[i].price}<span>$</span></h3>
            </div>
                <p>${e[i].description}</p>
                <button>Buy Me</button>
            </div>
        </div>`;
}
}

function main() {
 let products = [
    {
      img: "./images/1.jpg",  
      title: "Alfa Romeo Stelvio Quadrifoglio",
      price: 31.000,
      description: "Alfa Romeo Stelvio Quadrifoglio. 2.9L - 510 HP. საქართველოში 2022 წელს ჩამოიყვანეს. ემსახურება ავტორიზებული დილერის მიერ. თუ თქვენ გაქვთ რაიმე შეკითხვები - დარეკოთ."
    },
       {
      img: "./images/2.jpg",  
      title: "2024 GAC M8",
      price: 40.000,
      description: "მანქანა,  საუკეთესო მდგომარეობაᲨია. მახასიაᲗებლები: ბენზინის ძრავა: 2.0-ლიტრიანი ტურბოჩაბერვით (TGDI),  გიგანტური წინა ცხაური (Grille), LED ოპტიკა, VIP სავარძლები: მეორე რიგში განთავსებულია ე.წ. 'კაპიტნის სავარძლები' მასაჟის, ვენტილაციის, გათბობისა და ფეხის დასასვენებელი (Ottoman) ფუნქციით. "
    },
       {
      img: "./images/3.jpg",  
      title: "2016 Toyota RAV 4",
      price: 16.800,
      description: "მანქანა იდეალურ მდგომარეობაშია, კარების დამკეტები, მგზავრის ეკრანი, Bose-ს მუსიკა, პანორამული სახურავი, ადაპტური კრუიზ კონტროლი, ზოლის დაცვის სისტემა, 360 გრადუსიანი კამერები, R22 დისკები, მხოლოდ უკანა მარჯვენა კარია შეღებილი..WP1AA2AY3RDA11208"
    },
       {
      img: "./images/4.jpg",  
      title: "2024 Dodge Hornet",
      price: 17.500,
      description: "ავტომობილი არის  იდეალურ მდგომარეობაში ,უავარიო,ქარხნულ საღებავზე 4JGFD6BB2RB064683",
    },
       {
      img: "./images/5.jpg",  
      title: "2022 Lexus ES 250",
      price: 23.500,
      description: "იდეალურ მდგომარეობაში"
    },
       {
      img: "./images/6.jpg",  
      title: "2026 Lexus GX 550",
      price: 11.500,
      description: "იდიალურ მდგომარეობაშია დეტალებზე დამიკავშირდით მითითებულ ნომერზე 598 27 37 57 Whatsapp/viber რეალურად დაინტერესებულთან ფასზე შევთანხმდები."
    },
       {
      img: "./images/7.jpg",  
      title: "2018 Subaru Crosstrek 2.0i Limited",
      price: 10.500,
      description: "სასწრაფოდ ვყიდი. სხეულზე მცირე დეფექტებია. მდგომარეობა ძალიან კარგია. მანქანის დაზღვევა დიახ აგვისტო"
    },
       {
      img: "./images/8.jpg",  
      title: "2025 Lexus LX 500",
      price: 126.000,
      description: "დაუზიანებელი შეუღებავი დასერვისებული მანქანა. იდეალურ მდგომარეობაში... დღეს განვაბაჟე."
    },
       {
      img: "./images/9.jpg",  
      title: "2015 Honda FIT S პაკეტი",
      price: 5.700,
      description: "იყიდება 2015 წლიანი Honda Fit – იდეალურ მდგომარეობაში, ეკონომიური და პრაქტიკული ავტომობილი ყოველდღიური გამოყენებისთვის "
    },
       {
      img: "./images/10.jpg",  
      title: "2017 BMW M550",
      price: 30.000,
      description: "იდეალური აირბაგ გაუხსნელი მოყვება შავი აბლიცოვკა და თავისივე ორიგინალი ფარები 599093899"
    },
 ]

 showCards(products)
}

main();