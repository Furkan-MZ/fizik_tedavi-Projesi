<template>

<div class="fixed bottom-0 left-0 right-0 bg-gray-200 z-10 flex justify-center items-center w-full">
  <a href="/">
    <div class="border border-gray-400 px-2 py-3">1</div>
  </a>

  <a href="/ikinci">
    <div class="border border-gray-200 p-4">2</div>
  </a>
</div>

<div class="container-fluid mx-auto lg:flex justify-center ">

<div>
  <div class="swiper-container  mx-auto">
    <div class="swiper-wrapper  ">
      <div
        class="swiper-slide  "
        v-for="(slide, index) in slides"
        :key="index"
        :class="slide.className"
        :style="slide.style"
      >
        <img :src="slide.image" alt="" class="" />
        <h3 class="text-lg font-bold">{{ slide.title }}</h3>
        <p class="text-sm">{{ slide.description }}</p>
      </div>
    </div>
    <div class="swiper-pagination absolute right-azcıksola top-2 z-10"></div>

  </div>
</div>
</div>


<div class="container absolute w-55 -translate-y-mobile-cont lg:translate-x-55 lg:-translate-y-55 z-10"> 

<p class=" text-xl  lg:text-3xl font-semibold pb-3">Ozon Tedavisi ile Bağışıklığınız Güçlendirin, Enerjinizi Arttırın!</p>

<p class="pb-3">Ozon Terapisi, dolaşımı arttırarak ağrıları hafifletir ve bağışıklığı destekler . Ateşehir Fizik Tedavi'de doğal ve etkili bir 
  çözimle tanışın.

</p>

<button class="bg-black text-gray-200 rounded-lg text-center px-3 py-3">Daha Fazla Bilgi Al</button>
</div>



<section class="container-fluid mx-auto flex flex-col justify-center items-center p-3 ">

  <p class="text-black font-semibold text-3xl">Tedaviler</p>
  <p class="text-center">Lorem ipsum dolor sit, amet consectetur adipisicing elit. </p>

  <div class="container grid  sm:grid-cols-1  lg:grid-cols-3   lg:flex justify-center gap-3   ">
    
 
 
    <div class=" col-span-1    px-3 rounded-md">
<img width="300"   src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/leg.webp" alt="">

<div class="text-center relative bottom-14"> <p class="font-semibold text-gray-5">Ozon Tedavisi</p>
<p class="text-gray-500">(Bağışıklık ve Dolaşım destekleyici)</p></div>

    </div>
    
    <div class=" col-span-1    px-3 rounded-md">
<img width="300"   src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/leg.webp" alt="">

<div class="text-center relative bottom-14"> <p class="font-semibold text-gray-5">Ozon Tedavisi</p>
<p class="text-gray-500">(Bağışıklık ve Dolaşım destekleyici)</p></div>

    </div>

      
    <div class=" col-span-1    px-3 rounded-md">
<img width="300"   src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/leg.webp" alt="">

<div class="text-center relative bottom-14"> <p class="font-semibold text-gray-5">Ozon Tedavisi</p>
<p class="text-gray-500">(Bağışıklık ve Dolaşım destekleyici)</p></div>

    </div>



    
  </div>


  

 <div class="container grid  sm:grid-cols-1  lg:grid-cols-3   lg:flex justify-center gap-3   ">
    
 
 
    <div class=" col-span-1    px-3 rounded-md">
<img width="300"   src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/leg.webp" alt="">

<div class="text-center relative bottom-14"> <p class="font-semibold text-gray-5">Ozon Tedavisi</p>
<p class="text-gray-500">(Bağışıklık ve Dolaşım destekleyici)</p></div>

    </div>
    
    <div class=" col-span-1    px-3 rounded-md">
<img width="300"   src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/leg.webp" alt="">

<div class="text-center relative bottom-14"> <p class="font-semibold text-gray-5">Ozon Tedavisi</p>
<p class="text-gray-500">(Bağışıklık ve Dolaşım destekleyici)</p></div>

    </div>

      
    <div class=" col-span-1    px-3 rounded-md">
<img width="300"   src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/leg.webp" alt="">

<div class="text-center relative bottom-14"> <p class="font-semibold text-gray-5">Ozon Tedavisi</p>
<p class="text-gray-500">(Bağışıklık ve Dolaşım destekleyici)</p></div>

    </div>



    
  </div>






   <div class="container grid  sm:grid-cols-1  lg:grid-cols-3   lg:flex justify-center gap-3   ">
    
 
 
    <div class=" col-span-1    px-3 rounded-md">
<img width="300"   src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/leg.webp" alt="">

<div class="text-center relative bottom-14"> <p class="font-semibold text-gray-5">Ozon Tedavisi</p>
<p class="text-gray-500">(Bağışıklık ve Dolaşım destekleyici)</p></div>

    </div>
    
    <div class=" col-span-1    px-3 rounded-md">
<img width="300"   src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/leg.webp" alt="">

<div class="text-center relative bottom-14"> <p class="font-semibold text-gray-5">Ozon Tedavisi</p>
<p class="text-gray-500">(Bağışıklık ve Dolaşım destekleyici)</p></div>

    </div>

      
    <div class=" col-span-1    px-3 rounded-md">
<img width="300"   src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/leg.webp" alt="">

<div class="text-center relative bottom-14"> <p class="font-semibold text-gray-5">Ozon Tedavisi</p>
<p class="text-gray-500">(Bağışıklık ve Dolaşım destekleyici)</p></div>

    </div>



    
  </div>


<button class="mx-auto text-white bg-gray-500 lg:hover:bg-gray-300 transition  duration-300  rounded-md px-8 py-2">Tüm tedaviler</button>

  


</section>





<div class="container-fluid flex flex-col  justify-center items-center bg-gray-200 p-8">  
 
  <div style="height: 15px;"></div>

  <p class="text-4xl text-center font-bold">Neden Ataşehir Fizik Tedavi?</p>
   <p class="text-center pb-5">Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima amet consectetur necessitatibus repellat </p>


   <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 p-3 gap-6 flex justify-evenly items-center ">
    
    <div class="col-span-1 flex flex-col    justify-center items-center rounded-lg bg-white w-80  h-60"> 
      
             <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-hand-thumbs-up-fill" viewBox="0 0 16 16">
  <path d="M6.956 1.745C7.021.81 7.908.087 8.864.325l.261.066c.463.116.874.456 1.012.965.22.816.533 2.511.062 4.51a10 10 0 0 1 .443-.051c.713-.065 1.669-.072 2.516.21.518.173.994.681 1.2 1.273.184.532.16 1.162-.234 1.733q.086.18.138.363c.077.27.113.567.113.856s-.036.586-.113.856c-.039.135-.09.273-.16.404.169.387.107.819-.003 1.148a3.2 3.2 0 0 1-.488.901c.054.152.076.312.076.465 0 .305-.089.625-.253.912C13.1 15.522 12.437 16 11.5 16H8c-.605 0-1.07-.081-1.466-.218a4.8 4.8 0 0 1-.97-.484l-.048-.03c-.504-.307-.999-.609-2.068-.722C2.682 14.464 2 13.846 2 13V9c0-.85.685-1.432 1.357-1.615.849-.232 1.574-.787 2.132-1.41.56-.627.914-1.28 1.039-1.639.199-.575.356-1.539.428-2.59z"/>
</svg>

      <p class="text-black font-semibold">Steril Ortam</p> 
      
    <p class="text-black">Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus fugit id eaque repellat.</p>
    
    
    </div>


    
    <div class="col-span-1 flex flex-col justify-center items-center rounded-lg  bg-white w-80  h-60"> 
      
             <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-hand-thumbs-up-fill" viewBox="0 0 16 16">
  <path d="M6.956 1.745C7.021.81 7.908.087 8.864.325l.261.066c.463.116.874.456 1.012.965.22.816.533 2.511.062 4.51a10 10 0 0 1 .443-.051c.713-.065 1.669-.072 2.516.21.518.173.994.681 1.2 1.273.184.532.16 1.162-.234 1.733q.086.18.138.363c.077.27.113.567.113.856s-.036.586-.113.856c-.039.135-.09.273-.16.404.169.387.107.819-.003 1.148a3.2 3.2 0 0 1-.488.901c.054.152.076.312.076.465 0 .305-.089.625-.253.912C13.1 15.522 12.437 16 11.5 16H8c-.605 0-1.07-.081-1.466-.218a4.8 4.8 0 0 1-.97-.484l-.048-.03c-.504-.307-.999-.609-2.068-.722C2.682 14.464 2 13.846 2 13V9c0-.85.685-1.432 1.357-1.615.849-.232 1.574-.787 2.132-1.41.56-.627.914-1.28 1.039-1.639.199-.575.356-1.539.428-2.59z"/>
</svg>

      <p class="text-black font-semibold">Steril Ortam</p> 
      
    <p class="text-black">Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus fugit id eaque repellat.</p>
    
    
    </div>


    
    
    <div class="col-span-1 flex flex-col justify-center items-center rounded-lg bg-white w-80  h-60"> 
      
             <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" fill="currentColor" class="bi bi-hand-thumbs-up-fill" viewBox="0 0 16 16">
  <path d="M6.956 1.745C7.021.81 7.908.087 8.864.325l.261.066c.463.116.874.456 1.012.965.22.816.533 2.511.062 4.51a10 10 0 0 1 .443-.051c.713-.065 1.669-.072 2.516.21.518.173.994.681 1.2 1.273.184.532.16 1.162-.234 1.733q.086.18.138.363c.077.27.113.567.113.856s-.036.586-.113.856c-.039.135-.09.273-.16.404.169.387.107.819-.003 1.148a3.2 3.2 0 0 1-.488.901c.054.152.076.312.076.465 0 .305-.089.625-.253.912C13.1 15.522 12.437 16 11.5 16H8c-.605 0-1.07-.081-1.466-.218a4.8 4.8 0 0 1-.97-.484l-.048-.03c-.504-.307-.999-.609-2.068-.722C2.682 14.464 2 13.846 2 13V9c0-.85.685-1.432 1.357-1.615.849-.232 1.574-.787 2.132-1.41.56-.627.914-1.28 1.039-1.639.199-.575.356-1.539.428-2.59z"/>
</svg>

      <p class="text-black font-semibold">Steril Ortam</p> 
      
    <p class="text-black">Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus fugit id eaque repellat.</p>
    
    
    </div>



   </div>


</div>





<div class="container bg-white mx-auto ">
  <div class="grid grid-cols-1 lg:grid-cols-2 lg:flex justify-center items-center mx-auto">


    <div class=" rounded-lg"  > <img
        src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/hand-pain.webp"
        class="rounded-lg" width="440"  alt="Hand Pain"  /></div>
  
        <div class=" w-94 p-4 m-5" ><p class="text-gray-700 ">
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Sed auctor pharetra imperdiet. In mattis est sapien, vitae luctus urna sollicitudin ac. Mauris at tempor est. Fusce at dolor eu magna eleifend porttitor in ut libero. Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quos at nulla corrupti non error cupiditate .
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Velit deleniti voluptas explicabo odio sed repellendus sequi dicta officia hic aliquam, aperiam cumque ullam veniam blanditiis nesciunt aspernatur similique at porro!
      </p>
     <button class="p-2 m-4 bg-yellow-500 rounded-md px-5 py-2">Hakkımızda</button>
    </div>


  </div>
</div>



<section class="container-fluid bg-darkCream ">
  <div style="height: 40px;"></div>
  <p class=" text-white text-3xl font-bold text-center max-sm:p-3 lg:pb-3">Doğru Tanı, Güvenilir Tedavi ve Kalıcı Çözümler</p>
  <p class="text-white  text-center">Deneyimli Uzman kadromuzla modern fizik tedavi, rehabilitasyon ve yenilikçi destekleyici tedavi yöntemlerini  bir araya getiriyoruz</p> 
          <button class="mx-auto rounded-lg text-white bg-blue-300 flex  px-7 py-3 m-5">
            
            
            <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" class="bi bi-whatsapp pe-2" viewBox="0 0 16 16">
  <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"/>
</svg>

            
            İletişime geç 


          </button>


    <div style="height: 40px;"></div>
</section>




<section class="container-fluid bg-gray-200 text-center">
  <div style="height: 15px;"></div>
  <p class="font-bold text-black text-3xl p-3">Mutlu Hastalarımız Arasında Yerinizi Alın</p>
  <p class="text-black p-3">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione, suscipit</p>

  <div class="container bg-white text-black rounded-lg text-center p-6 m-3 lg:w-85  mx-auto"><p>"Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat id at, quidem, eos tempore nam possimus exercitationem accusantium minima quibusdam magnam quia animi in velit, quas pariatur harum iusto rem!"</p> 
    <p class="pt-4" >Ahmet H.</p>
    <p class="text-sm pt-2">Mühendis</p>
  </div>


   <div style="height: 40px;"></div>
</section>

<div class="container-fluid bg-white text-center">
  <p class="text-2xl text-black font-semibold text-center py-6">BLOG</p>
  <p class="text-center pb-5">
    Lorem ipsum dolor, sit amet consectetur adipisicing elit. Quis ratione fuga rerum atque magni.
  </p>

  <!-- Grid düzeni -->
  <div class="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  mx-auto lg:flex justify-center">
    <!-- İlk resim bloğu -->
    <div class="col-span-1 text-center text-black">
      <img
        src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/prp.webp"
        width="320"
        class="rounded-lg mx-auto"
        alt=""
      />
      <p class="text-center px-2">Kafa travması belirtileri ve erken teşhis Önemi</p>
    </div>

    <!-- İkinci resim bloğu -->
    <div class="col-span-1 text-center text-black">
      <img
        src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/hand-pain.webp"
        class="rounded-lg mx-auto"
        width="320"
        alt=""
      />
      <p class="text-center px-3">Ayna terapisi: Nörolojik Hastalıklarda Yansımanın Gücü</p>
    </div>

    <!-- Üçüncü resim bloğu -->
    <div class="col-span-1 text-center text-black">
      <img
        src="https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/kneepain.webp"
        width="320"
        class="mx-auto rounded-lg"
        alt=""
      />
      <p class="text-center">Afazi Tedavisi: Konuşma terapisi ile iletişimi yeniden kurmak</p>
    </div>
  </div>

  <!-- Buton -->
  <div>
    <button class="text-center text-white rounded-lg px-20 py-2 m-6 bg-blue-600">
      Tüm yazılar
    </button>
  </div>
</div>

<div style="height: 50px"></div>












<div style="height: 150px;"></div>


</template>

<style>

.swiper-container{
  position: relative;

}

.swiper-slide{
   display: flex;
   justify-content: center;
   align-items: center;

}

.swiper-pagination{
  position: relative;
}


</style>


<script setup>
definePageMeta({
  layout: 'custom',
});







import { onMounted } from 'vue';
import Swiper from 'swiper/bundle';
import 'swiper/css/bundle';


const slides = [
  {
    image: "https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/prp.webp",
   
    className: "rounded-lg mx-auto  object-cover",
    
  },
  {
    image: "https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/hand-pain.webp",
    
    className: "rounded-lg mx-auto object-cover ",
   
  },
  {
    image: "https://www.atasehirfiziktedavi.com/wp-content/uploads/2019/08/kneepain.webp",
  
    className: "rounded-lg mx-auto object-cover",
    
  }
];

onMounted(() => {
  const swiper = new Swiper('.swiper-container', {
    loop: true, // Sonsuz döngü
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    slidesPerView: 1, // Aynı anda sadece 1 slayt göster
    centeredSlides: false, // Slaytı merkeze hizalamayı kapat
    spaceBetween: 0, // Slaytlar arasındaki boşluğu sıfırla
  });
});

</script>

<style>
body{

  overflow-x: hidden;

}
details summary {
    list-style: none; /* Varsayılan simgeleri kaldırır */
    cursor: pointer; /* İşaretçinin el şeklinde görünmesini sağlar */
     position: relative;
    padding-left: 1.5em; /* Sol tarafta simge için alan yaratır */
}

details summary::after {
    content: '➕'; /* Artı simgesi */
    position: absolute;
    right: 0;
}

details[open] summary::after {
    content: '➖'; /* Eksi simgesi */
}


.swiper-container{
  margin: 0;
  max-width: 1500px;
 overflow: hidden;


}


.swiper-slide {
  display: flex;
  justify-content: center; /* Yatayda ortalama */
  align-items: center;    /* Dikeyde ortalama */
  height: 100%;           /* Swiper yüksekliğini kaplar */
  text-align: center;
}


.swiper-pagination {
  position: absolute;
  bottom: 5rem;
  
}

.swiper-pagination-bullet
{
background-color: black;
outline: 2px solid red;
width: 13px;
height: 13px;

}








@media (min-width:1000px){


.swiper-slide img {
  width: 1200px;; /* Görsellerin taşıyıcı alana sığmasını sağlar */
   /* Görseller taşıyıcı yükseklikten taşmaz */
  object-fit: cover; /* Görsel orantılı bir şekilde boyutlandırılır */
  margin: 0;
  padding: 10px;
}



.swiper-pagination-bullet{

width: 30px;
height: 30px;
border-radius: 50%;



}

}




</style>