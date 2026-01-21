# Random Story Generator

.PHONY: help run stop logs clean

help:
	@echo "Random Story Generator Commands:"
	@echo "  run    - Start the application"
	@echo "  stop   - Stop the application" 
	@echo "  logs   - View logs"
	@echo "  clean  - Remove containers and images"

run:
	./run.sh

stop:
	docker-compose down

logs:
	docker-compose logs -f

clean:
	docker-compose down -v --rmi all --remove-orphans