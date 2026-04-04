<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12">
        <v-carousel>
          <v-carousel-item
            v-for="ad in ads"
            :key="ad.id"
            :src="ad.src"
            cover
          >
            <div class="ad-link">
              <v-btn class="error" :to="'/ad/' + ad.id">
                {{ ad.title }}
              </v-btn>
            </div>
          </v-carousel-item>
        </v-carousel>
      </v-col>
    </v-row>
  </v-container>

  <v-container>
    <v-row>
      
      <!-- GRID -->
      <v-col
        v-for="ad in ads"
        :key="ad.id"
        cols="12"
        sm="6"
        md="4"
      >
        <v-card class="mb-4">

          <v-img
            :src="ad.src"
            height="200px"
            cover
          />

          <v-card-title>
            <div>
              <h3 class="headline mb-0">{{ ad.title }}</h3>
              <div>{{ ad.desc }}</div>
            </div>
          </v-card-title>

          <v-card-actions>
            <v-spacer />

            <v-btn variant="text" :to="'/ad/' + ad.id">
              Open
            </v-btn>

            <v-btn color="primary">
              Buy
            </v-btn>

          </v-card-actions>

        </v-card>
      </v-col>

    </v-row>
  </v-container>
</template>

<script>
export default{
  data () { 
	return {
		ads:[
			{
				title:"First",
				desc:"First Desc",
				promo: true,
				src: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
				id:"1"
			},
			{
				title:"Second",
				desc:"Second Desc",
				promo: true,
				src: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8",
				id:"2"
			},
			{
				title:"Third",
				desc:"Thitd Desc",
				promo: true,
				src: "https://images.unsplash.com/photo-1527814050087-3793815479db",
				id:"3"
			},
			{
				title:"Fouth",
				desc:"Fouth Desc",
				promo: true,
				src: "https://images.unsplash.com/photo-1605773527852-c546a8584ea3",
				id:"4"
			}
		]
	} 	
}
}
</script>
<style scoped>
	.ad-link {
		position:absolute;
		bottom: 50px;
		left:50%;
		background: rgb(0,0,0,0.5);
		transform: translate(-50%,0);
		padding: 5px 15px;
		border-top-right-radius: 5px;
		border-top-left-radius: 5px;
	}
</style>
