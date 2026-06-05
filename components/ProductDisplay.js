app.component('product-display', {
    // prop validate
    props: {
      premium:{
        type: Boolean,
        required: true
      }
    },
    template:
        /*html*/

        ` <div class="product-display">
          <div class="product-container">
            <div class="product-image">
              <img :src="image"> 
              <!-- v-bind - директива Vue, которая говорит: «возьми атрибут src у тега img и сделай его значение реактивным». -->
            </div>
            <div class="product-info">
               <h1>{{ title }}</h1>
               <!-- <p v-show="inventory"> In Stock</p> -->
               <p v-if="inStock">In Stock</p>
               <!-- <p v-else-if="inventory <=10 && inventory > 0">Almost sold out!</p> -->
               
               <p v-else>Out of Stock</p>
               <p>Shipping: {{shipping}} </p>
               <!-- Директивы v-if v-else v-show Это директивы условного рендеринга во Vue.js. Они управляют отображением элементов на странице -->
              <ul>
                <li v-for='detail in details'>{{detail}}</li>
                <!-- v-for специальная директива Она позволяет создавать списки на основе массивов, 
                 перебирать свойства объектов или генерировать числовые диапазоны, превращая данные из скрипта в элементы -->
              </ul>
                  <div v-for="(variant, index) in variants"
                  :key="variant.id"
                    @mouseover="updateVariant(index)"
                    class="color-circle"
                    :style="{backgroundColor: variant.color}"
          
            
                    >{{variant.color}}</div>
                      <button class="button"
                      :class="{disabledButton: !inStock}"
                       v-on:click="addToCart"
                       :disabled='!inStock'
                       >Add to Cart</button>
              <!-- v-on слушатель событий (event listener). -->
               <!-- через консоль mountedApp.inStock =true тогда кнопка вновь станет доступной -->

                </div>
          </div>
        </div>
        <review-list :reviews="reviews"></review-list>
    <review-form @review-submitted="addReview"></review-form>
      </div>`,

    data() {
        return {

            cart: 0,
            product: 'Socks',
            activeClass: true,
            brand: 'Vue Mastery',
            SelectedVariant: 0,
           reviews: [],
            details: ['50 cotton', '30% woll', '20% polyester'],
            variants: [
                { id: 2234, color: "green", image: './assets/images/socks_green.jpg', quantity: 50 },
                { id: 2235, color: "blue", image: './assets/images/socks_blue.jpg', quantity: 0 },
            ]
        }
    },
    methods: {
        addToCart() {
            this.cart += 1
            //    когда нажмут на кнопку — увеличь cart на 1
            this.$emit('add-to-cart', this.variants[this.SelectedVariant].id)
        // слушатель:@add-to-cart
        },
        updateVariant(index) {
            this.SelectedVariant = index
        },
      addReview(review) {
    this.reviews.push(review)
  }
    },


    computed: {
        title() {
            return this.brand + ' ' + this.product
        },

        image() {
            return this.variants[this.SelectedVariant].image
        },

        inStock() {
            return this.variants[this.SelectedVariant].quantity
        },

        shipping(){
            if (this.premium){
                return 'Free'
            }
            return 2.99
        }
    }


})