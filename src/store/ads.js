export default {
    state: {
        ads: [
            {
                title: "First",
                desc: "First Desc",
                promo: true,
                src: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7",
                id: "1"
            },
            {
                title: "Second",
                desc: "Second Desc",
                promo: true,
                src: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8",
                id: "2"
            },
            {
                title: "Third",
                desc: "Thitd Desc",
                promo: true,
                src: "https://images.unsplash.com/photo-1527814050087-3793815479db",
                id: "3"
            },
            {
                title: "Fouth",
                desc: "Fouth Desc",
                promo: true,
                src: "https://images.unsplash.com/photo-1605773527852-c546a8584ea3",
                id: "4"
            }

        ]
    },
    mutations: {
        createAd(state, payload) {
            state.ads.push(payload)
        }
    },
    actions: {
        createAd({ commit }, payload) {
            payload.id = Math.random()
            commit('createAd', payload)
        }
    },
    getters: {
        ads(state) {
            return state.ads
        },
        promoAds(state) {
            return state.ads.filter(ad => {
                return ad.promo
            })
        },
        myAds(state) {
            return state.ads
        },
        adById(state) {
            return id => {
                return state.ads.find(ad => ad.id == id)
            }
        }

    }
}