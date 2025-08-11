from fastapi import APIRouter, Query
import httpx

router = APIRouter(prefix="/misc", tags=["misc"])

@router.get("/ziplookup")
async def ziplookup(q: str = Query(..., description="郵便番号 (123-4567 形式可)")):
    # Proxy to Japan ZipCloud
    zipnum = q.replace("-", "")
    url = f"https://zipcloud.ibsnet.co.jp/api/search?zipcode={zipnum}"
    async with httpx.AsyncClient() as client:
        r = await client.get(url, timeout=10)
        data = r.json()
    # Normalize simple shape
    if data.get("results"):
        r0 = data["results"][0]
        return {
            "prefecture": r0["address1"],
            "city": r0["address2"],
            "address1": r0["address3"],
        }
    return {}
