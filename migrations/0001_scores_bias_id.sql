-- Identify biases by a language-independent id (the name of the content folder)
-- instead of the localized slug.
--
-- Scores used to be stored under the slug of the language the quiz was played in
-- (e.g. "ancrage" in French, "anchoring" in English), so one bias could have two rows
-- per user. This migration merges them (keeping the best score), then renames the column.
--
-- Only for databases created with the previous schema (column `bias_slug`).
-- A database created from the current schema.sql already has `bias_id`.
-- English slugs already equal the folder name, so only French slugs need remapping.

-- ancrage -> anchoring
UPDATE scores
SET situation_score = previous.situation_score,
    quiz_correct = previous.quiz_correct,
    quiz_total = previous.quiz_total,
    total_score = previous.total_score,
    completed_at = previous.completed_at
FROM scores AS previous
WHERE scores.bias_slug = 'anchoring'
  AND previous.bias_slug = 'ancrage'
  AND previous.user_uuid = scores.user_uuid
  AND previous.total_score > scores.total_score;

DELETE FROM scores
WHERE bias_slug = 'ancrage'
  AND user_uuid IN (SELECT user_uuid FROM scores WHERE bias_slug = 'anchoring');

UPDATE scores SET bias_slug = 'anchoring' WHERE bias_slug = 'ancrage';

-- disponibilite -> availability
UPDATE scores
SET situation_score = previous.situation_score,
    quiz_correct = previous.quiz_correct,
    quiz_total = previous.quiz_total,
    total_score = previous.total_score,
    completed_at = previous.completed_at
FROM scores AS previous
WHERE scores.bias_slug = 'availability'
  AND previous.bias_slug = 'disponibilite'
  AND previous.user_uuid = scores.user_uuid
  AND previous.total_score > scores.total_score;

DELETE FROM scores
WHERE bias_slug = 'disponibilite'
  AND user_uuid IN (SELECT user_uuid FROM scores WHERE bias_slug = 'availability');

UPDATE scores SET bias_slug = 'availability' WHERE bias_slug = 'disponibilite';

-- effet-groupe -> bandwagon
UPDATE scores
SET situation_score = previous.situation_score,
    quiz_correct = previous.quiz_correct,
    quiz_total = previous.quiz_total,
    total_score = previous.total_score,
    completed_at = previous.completed_at
FROM scores AS previous
WHERE scores.bias_slug = 'bandwagon'
  AND previous.bias_slug = 'effet-groupe'
  AND previous.user_uuid = scores.user_uuid
  AND previous.total_score > scores.total_score;

DELETE FROM scores
WHERE bias_slug = 'effet-groupe'
  AND user_uuid IN (SELECT user_uuid FROM scores WHERE bias_slug = 'bandwagon');

UPDATE scores SET bias_slug = 'bandwagon' WHERE bias_slug = 'effet-groupe';

-- effet-halo -> halo-effect
UPDATE scores
SET situation_score = previous.situation_score,
    quiz_correct = previous.quiz_correct,
    quiz_total = previous.quiz_total,
    total_score = previous.total_score,
    completed_at = previous.completed_at
FROM scores AS previous
WHERE scores.bias_slug = 'halo-effect'
  AND previous.bias_slug = 'effet-halo'
  AND previous.user_uuid = scores.user_uuid
  AND previous.total_score > scores.total_score;

DELETE FROM scores
WHERE bias_slug = 'effet-halo'
  AND user_uuid IN (SELECT user_uuid FROM scores WHERE bias_slug = 'halo-effect');

UPDATE scores SET bias_slug = 'halo-effect' WHERE bias_slug = 'effet-halo';

-- aversion-perte -> loss-aversion
UPDATE scores
SET situation_score = previous.situation_score,
    quiz_correct = previous.quiz_correct,
    quiz_total = previous.quiz_total,
    total_score = previous.total_score,
    completed_at = previous.completed_at
FROM scores AS previous
WHERE scores.bias_slug = 'loss-aversion'
  AND previous.bias_slug = 'aversion-perte'
  AND previous.user_uuid = scores.user_uuid
  AND previous.total_score > scores.total_score;

DELETE FROM scores
WHERE bias_slug = 'aversion-perte'
  AND user_uuid IN (SELECT user_uuid FROM scores WHERE bias_slug = 'loss-aversion');

UPDATE scores SET bias_slug = 'loss-aversion' WHERE bias_slug = 'aversion-perte';

-- survivant -> survivorship
UPDATE scores
SET situation_score = previous.situation_score,
    quiz_correct = previous.quiz_correct,
    quiz_total = previous.quiz_total,
    total_score = previous.total_score,
    completed_at = previous.completed_at
FROM scores AS previous
WHERE scores.bias_slug = 'survivorship'
  AND previous.bias_slug = 'survivant'
  AND previous.user_uuid = scores.user_uuid
  AND previous.total_score > scores.total_score;

DELETE FROM scores
WHERE bias_slug = 'survivant'
  AND user_uuid IN (SELECT user_uuid FROM scores WHERE bias_slug = 'survivorship');

UPDATE scores SET bias_slug = 'survivorship' WHERE bias_slug = 'survivant';

ALTER TABLE scores RENAME COLUMN bias_slug TO bias_id;
