.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1349 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1349 demo
grafico:
	./bin/ara1349 grafico > assets/grafico.svg
serve:
	./bin/ara1349 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1349 grafico > /tmp/ara1349-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1349-grafico-check.svg
	./bin/ara1349 demo > /dev/null
	./bin/ara1349 plan exemplo/projeto.json > /dev/null
clean:
	rm -rf node_modules dist tools/__pycache__
