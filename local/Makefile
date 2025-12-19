build-image:
	docker build -t oa-web .

run-container:
	docker run -p 3000:3000 -e NUXT_API_URL=https://dev-api.tasco.com.vn/ -e NUXT_SESSION_PASSWORD=4e6260f190d3411eb8b2f753e46bc3d8 oa-web