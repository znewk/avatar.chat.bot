docker build . -t eappportal:dev
docker run -d -p 5173:5173 --network=outside -h eappportal eappportal:dev