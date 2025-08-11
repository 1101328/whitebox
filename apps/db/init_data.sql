-- WhiteBox 초기 데이터베이스 설정
CREATE TABLE IF NOT EXISTS users (
    id VARCHAR PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    email_verified BOOLEAN DEFAULT FALSE,
    
    -- Backward-compat single-field names
    nameKanji VARCHAR(255),
    nameKana VARCHAR(255),
    
    -- Split names (preferred)
    familyNameKanji VARCHAR(255),
    givenNameKanji VARCHAR(255),
    familyNameKana VARCHAR(255),
    givenNameKana VARCHAR(255),
    
    -- 개인정보
    gender VARCHAR(16),
    phone VARCHAR(32),
    birthday VARCHAR(16),
    
    -- 주소 정보
    postalCode VARCHAR(16),
    prefecture VARCHAR(64),
    city VARCHAR(128),
    chomei VARCHAR(128),
    chome VARCHAR(16),
    ban VARCHAR(16),
    go VARCHAR(16),
    banchi VARCHAR(128),
    building VARCHAR(128)
);

-- 이메일 인덱스 생성
CREATE INDEX IF NOT EXISTS ix_users_email ON users(email);
