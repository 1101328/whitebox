#!/usr/bin/env python3
"""
test@test.com 계정 외의 모든 사용자 삭제
"""

import psycopg2

def clean_users():
    # PostgreSQL 연결
    conn = psycopg2.connect(
        host="localhost",
        port="5432",
        database="appdb",
        user="appuser",
        password="apppass"
    )
    
    cursor = conn.cursor()
    
    try:
        # 1. 현재 사용자 목록 확인
        print("1. 현재 사용자 목록 확인 중...")
        cursor.execute("""
            SELECT id, email, email_verified, created_at 
            FROM users 
            ORDER BY created_at;
        """)
        
        users = cursor.fetchall()
        print(f"총 {len(users)}명의 사용자가 있습니다:")
        for user in users:
            print(f"  - {user[1]} (ID: {user[0]}, 인증: {user[2]})")
        
        # 2. test@test.com 계정 외 삭제
        print("\n2. test@test.com 계정 외 모든 사용자 삭제 중...")
        cursor.execute("""
            DELETE FROM users 
            WHERE email != 'test@test.com';
        """)
        
        deleted_count = cursor.rowcount
        print(f"✅ {deleted_count}명의 사용자가 삭제되었습니다.")
        
        # 3. 변경사항 커밋
        conn.commit()
        
        # 4. 삭제 후 사용자 목록 확인
        print("\n3. 삭제 후 사용자 목록:")
        cursor.execute("""
            SELECT id, email, email_verified, created_at 
            FROM users 
            ORDER BY created_at;
        """)
        
        remaining_users = cursor.fetchall()
        for user in remaining_users:
            print(f"  - {user[1]} (ID: {user[0]}, 인증: {user[2]})")
        
        print(f"\n🎯 총 {len(remaining_users)}명의 사용자가 남아있습니다.")
        
        # 5. test@test.com 계정이 없다면 생성
        if not remaining_users:
            print("\n4. test@test.com 계정이 없습니다. 생성 중...")
            cursor.execute("""
                INSERT INTO users (
                    id, email, password_hash, email_verified,
                    nameKanji, nameKana, familyNameKanji, givenNameKanji, familyNameKana, givenNameKana,
                    gender, phone, birthday, postalCode, prefecture, city, chomei, chome, ban, go, building
                ) VALUES (
                    gen_random_uuid(), 'test@test.com', 
                    '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj3bp.8H8K2i', -- 'password123'
                    true, 'テスト 太郎', 'テスト タロウ', 'テスト', '太郎', 'テスト', 'タロウ',
                    'male', '090-1234-5678', '1990-01-01', '100-0001', '東京都', '千代田区', '千代田', '1', '1', '1', 'テストビル'
                );
            """)
            conn.commit()
            print("✅ test@test.com 계정이 생성되었습니다.")
            
    except Exception as e:
        print(f"❌ 오류 발생: {e}")
        conn.rollback()
        raise
    finally:
        cursor.close()
        conn.close()

if __name__ == "__main__":
    print("🧹 사용자 정리 시작...")
    clean_users()
    print("🎯 사용자 정리 완료!")
