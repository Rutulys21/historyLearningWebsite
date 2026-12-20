CREATE TABLE exam (
id BIGSERIAL PRIMARY KEY,
year INT NOT NULL,
title VARCHAR(255) NOT NULL
);

CREATE TABLE task(
    id BIGSERIAL PRIMARY KEY,
    exam_id BIGINT NOT NULL REFERENCES exam(id),
    type VARCHAR(10) NOT NULL CHECK (type IN ('TEST', 'OPEN')),
    task_number VARCHAR(20) NOT NULL,
    display_order INT NOT NULL CHECK (display_order > 0),
    max_score INT NOT NULL CHECK (max_score > 0),
    period_year VARCHAR(50),
    text TEXT NOT NULL,
    context_text TEXT,
    correct_answer_text TEXT,
    explanation TEXT
);

CREATE TABLE test_task_option(
    id BIGSERIAL PRIMARY KEY,
    task_id BIGINT NOT NULL REFERENCES task(id) ON DELETE CASCADE,
    text TEXT NOT NULL,
    is_correct BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE task_source(
    id BIGSERIAL PRIMARY KEY,
    task_id BIGINT NOT NULL REFERENCES task(id) ON DELETE CASCADE,
    label VARCHAR(50) NOT NULL,
    title TEXT,
    content TEXT NOT NULL,
    display_order INT NOT NULL DEFAULT 0 CHECK (display_order >= 0)
);

CREATE TABLE task_image(
    id BIGSERIAL PRIMARY KEY,
    task_id BIGINT NOT NULL REFERENCES task(id) ON DELETE CASCADE,
    task_source_id BIGINT REFERENCES task_source(id) ON DELETE SET NULL,
    image_path VARCHAR(500) NOT NULL,
    image_type VARCHAR(30) NOT NULL DEFAULT 'OTHER' CHECK (image_type IN ('MAP', 'CARTOON', 'PORTRAIT', 'PHOTO', 'DOCUMENT', 'CHART', 'OTHER')),
    alt_text TEXT,
    caption TEXT,
    display_order INT NOT NULL DEFAULT 0 CHECK (display_order >= 0)
);

CREATE TABLE task_answer_field (
    id BIGSERIAL PRIMARY KEY,
    task_id BIGINT NOT NULL REFERENCES task(id) ON DELETE CASCADE,
    field_key VARCHAR(50) NOT NULL,
    label VARCHAR(100) NOT NULL,
    display_order INT NOT NULL CHECK (display_order > 0),
    UNIQUE (task_id, field_key)
);

CREATE TABLE attempt (
     id BIGSERIAL PRIMARY KEY,
     task_id BIGINT NOT NULL REFERENCES task(id),
     selected_option_id BIGINT REFERENCES test_task_option(id),
     submitted_answer TEXT,
     score INT,
     ai_feedback TEXT,
     evaluation_status VARCHAR(20) NOT NULL DEFAULT 'PENDING'
         CHECK (evaluation_status IN ('PENDING', 'EVALUATED', 'FAILED')),
     created_at TIMESTAMP NOT NULL DEFAULT now()
 );

 CREATE INDEX idx_task_exam ON task(exam_id);
 CREATE INDEX idx_task_period ON task(period_year);
 CREATE INDEX idx_test_task_option ON test_task_option(task_id);
 CREATE INDEX idx_task_source_task ON task_source(task_id);
 CREATE INDEX idx_task_image_task ON task_image(task_id);
 CREATE INDEX idx_attempt_task ON attempt(task_id);