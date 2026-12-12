# All project commands. Run "make" to see the list.
.DEFAULT_GOAL := help
.PHONY: help install dev build zip deploy deploy-pages sprite grid build-php check clean

help:
	@echo make install - install packages
	@echo make dev - build, watch and serve
	@echo make build - production build
	@echo make zip - build and pack into a ZIP
	@echo make deploy - build and upload over FTPS
	@echo make deploy-pages - build and publish to GitHub Pages
	@echo make sprite - rebuild the SVG sprite
	@echo make grid - generate smart-grid SCSS
	@echo make build-php - build with PHP files
	@echo make check - check links in the built HTML
	@echo make clean - remove node_modules, build and ZIP

install:
	npm ci

dev:
	npm run dev

build:
	npm run build

zip:
	npm run zip

deploy:
	npm run deploy

deploy-pages:
	npm run deployG

sprite:
	npm run svgSprive

grid:
	npm run grid

build-php:
	npm run buildJSnoMinPhp

check:
	npm run check

clean:
	node scripts/clean.mjs
