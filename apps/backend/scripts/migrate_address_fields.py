#!/usr/bin/env python3
"""
데이터베이스 마이그레이션 스크립트
address1 → chomei, address2 → building 컬럼명 변경
"""

import sys
import os
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import create_engine, text
from core.config import settings

def migrate_address_fields():
    """address1을 chomei로, address2를 building으로 변경"""
    
    # 데이터베이스 연결
    engine = create_engine(settings.DATABASE_URL)
    
    with engine.connect() as conn:
        try:
            # 1. address1 → chomei로 컬럼명 변경
            print("1. address1 컬럼을 chomei로 변경 중...")
            conn.execute(text("""
                ALTER TABLE users 
                RENAME COLUMN address1 TO chomei;
            """))
            
            # 2. address2 → building으로 컬럼명 변경
            print("2. address2 컬럼을 building으로 변경 중...")
            conn.execute(text("""
                ALTER TABLE users 
                RENAME COLUMN address2 TO building;
            """))
            
            # 3. 변경사항 커밋
            conn.commit()
            print("✅ 마이그레이션 완료!")
            print("   - address1 → chomei")
            print("   - address2 → building")
            
        except Exception as e:
            print(f"❌ 마이그레이션 실패: {e}")
            conn.rollback()
            raise

if __name__ == "__main__":
    print("🚀 주소 필드 마이그레이션 시작...")
    migrate_address_fields()
    print("🎯 마이그레이션 완료!")
