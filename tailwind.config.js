/** @type {import('tailwindcss').Config} */
export default {
  content: [],
  theme: {
    extend: {

colors: {
        cream: '#f5f5dc', // Krem rengin HEX kodu
        darkCream: '#e0c19c', 
      },

       width: {
        '25': '6.25rem', // w-25 (100px)
        '35': '8.75rem', // w-35 (140px)
        '45': '11.25rem', // w-45 (180px)
        '55':'24rem',
         '85': '40rem', //w-65
         '94':'33rem',
         '115':'45rem',
         'special':'60rem',
         'kutucuk':'15rem',
      },
transform: {
        'specialt': '3rem',
        '55': '20rem',
        'MB':'10rem',
      },

      spacing: {
        '55': '31rem',  // Burada 55 için özel bir değer tanımlıyorsunuz
        'mobile-cont':'13rem',
        'azcıksola':'5rem',
        'sağa':'10rem',
      },




    },
  },
  plugins: [],
}

