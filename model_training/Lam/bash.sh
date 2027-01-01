pip install -e '.[ingest,dev]'
claude-oss ingest-hf ORGANIZATION/DATASET --split train --output data/raw/import.jsonl
claude-oss validate data/raw/import.jsonl
claude-oss deduplicate data/raw/import.jsonl --output data/processed/unique.jsonl
claude-oss split data/processed/unique.jsonl --output-dir data/processed/splits
claude-oss quality data/processed/unique.jsonl --output data/processed/quality.json
claude-oss analyze data/processed/unique.jsonl --tokenizer MODEL_ID
