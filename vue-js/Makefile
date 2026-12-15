DOCKER_COMPOSE ?= docker compose
DOCKER_USER ?= "$(shell id -u):$(shell id -g)"

up:
	@$(DOCKER_COMPOSE) run --rm -p 127.0.0.1:5173:5173 -w /home/node/app/pokedex node npm run dev -- --host 0.0.0.0 --strictPort

up-build:
	@docker compose up -d --build

up-build-linux:
	@docker compose down
	@docker compose build --no-cache --build-arg USER_ID=$$(id -u) --build-arg GROUP_ID=$$(id -g) && docker compose up -d

down:
	@docker compose down

node:
	@docker compose exec node bash

l-node:
	@docker compose logs node -f
