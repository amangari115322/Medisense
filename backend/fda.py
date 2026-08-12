import httpx



async def get_drug_info(medicine_name: str) -> dict:
    """Extract drug info from OpenFDA API"""
    try:
        # Search by exact or partial brand name
        url = f"https://api.fda.gov/drug/label.json?search=openfda.brand_name:\"{medicine_name}\"&limit=1"
        async with httpx.AsyncClient() as client:
            response = await client.get(url, timeout=10.0)
            
        data = response.json()
        if "error" in data:
            return _empty_drug_info()
            
        result = data.get("results", [])[0]
        
        purpose = _safe_extract(result, "purpose")
        warnings = _safe_extract(result, "warnings")
        side_effects = _safe_extract(result, "adverse_reactions")
        dosage_info = _safe_extract(result, "dosage_and_administration")
        
        return {
            "purpose": purpose[:300] + "..." if len(purpose) > 300 else purpose,
            "warnings": warnings[:300] + "..." if len(warnings) > 300 else warnings,
            "side_effects": side_effects[:300] + "..." if len(side_effects) > 300 else side_effects,
            "dosage_info": dosage_info[:300] + "..." if len(dosage_info) > 300 else dosage_info
        }
        
    except Exception as e:
        return _empty_drug_info()

def _safe_extract(result: dict, key: str) -> str:
    val = result.get(key, ["No information found"])
    if isinstance(val, list) and len(val) > 0:
        return str(val[0])
    return "No information found"

def _empty_drug_info():
    return {
        "purpose": "No information found",
        "warnings": "No information found",
        "side_effects": "No information found",
        "dosage_info": "No information found"
    }
