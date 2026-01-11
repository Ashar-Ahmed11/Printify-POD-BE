const express = require('express');
const router = express.Router();
const got = require('got');

const BLUEPRINTS_API = 'https://api.printify.com/v1/catalog/blueprints.json';

router.get('/blueprints', async (req, res) => {
  const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6Ijg1MWYxNTg2ZDZmZWQ3YWFjYzBkN2JlYjAxOGU0YTc0MzUwODM5ZjZlMDE4ODlkN2FhOTIxOGNjNzJlYTFkMGQzMTZiMzVjMDkwZWQ5MzhlIiwiaWF0IjoxNzY3ODA0NjE5LjE2MDQyMSwibmJmIjoxNzY3ODA0NjE5LjE2MDQyMywiZXhwIjoxNzk5MzQwNjE5LjE1MTY4MSwic3ViIjoiMjU5NDc0NzgiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.IFAn5vhLVXW4zcmDkIfcqopTK_Nb1n-TP75khte3G8GBtu-sPu7j6V79G6HzDQ01n8HvLUNZ0YnJ3gKcVcBOrideMpw8iAXFRleRwOqxe7-UarmX_woFry0qc56ZmdJwgf8hu3qRFWdSWua0ecnx0nOVJs93Uk-TlTdvO87eMjrDlPj_nRJwF1EkDwsGlZHkrRTIVILDkL2-4dFPz47btkKYgCqdJWKJWXUT8EpaSTQMaPbUpC_6v5Od4YGp0gJNwdbwOHyyJK7LU4D9xPYmzFlft942EUmp-bybQL1cp9821QZnyPARUDtauQVk3QQNPIXfKa8LRmBzAj7pbGCmK5C2D7DB0JjQggpKz7F5YtUEgcOVABSWIuUgTBegNzteSkN7_MByR90DEM1LVWEcPIoqs7Zz94bUAJls548Gvc9z_37sVdKvoRLU23yXJs2L7EiLYmCBjoHeNiS7rph9aIO5mysPEdhzPDJN3ientHt3z4Gq23d6JoBm0pkOOVwOOyS-4RpoBX80LGIthzmYi42_wy77C6w_XM-P8AH0AN2WuwkdZ3xS9PV441UtCKnKyelgMGVXDa_kQAws7f2pYvq3Xs_yT7QDghyDaLXdtsh7Mg--a_PZYQUUYLJJik-1XbGP4zoZfB6D1LWGl_hr3QzF_MQE-CLJcfIZDrpj5SQ";
  if (!token) return res.status(500).json({ error: 'Missing PRINTIFY_TOKEN' });
  try {
    const response = await got(BLUEPRINTS_API, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: 'json',
      timeout: { request: 10000 }
    });
    res.json(response.body);
  } catch (err) {
    const status = err.response?.statusCode || 500;
    res.status(status).json({ error: err.message || 'Upstream error' });
  }
});

router.get('/blueprints/:id', async (req, res) => {
  const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6Ijg1MWYxNTg2ZDZmZWQ3YWFjYzBkN2JlYjAxOGU0YTc0MzUwODM5ZjZlMDE4ODlkN2FhOTIxOGNjNzJlYTFkMGQzMTZiMzVjMDkwZWQ5MzhlIiwiaWF0IjoxNzY3ODA0NjE5LjE2MDQyMSwibmJmIjoxNzY3ODA0NjE5LjE2MDQyMywiZXhwIjoxNzk5MzQwNjE5LjE1MTY4MSwic3ViIjoiMjU5NDc0NzgiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.IFAn5vhLVXW4zcmDkIfcqopTK_Nb1n-TP75khte3G8GBtu-sPu7j6V79G6HzDQ01n8HvLUNZ0YnJ3gKcVcBOrideMpw8iAXFRleRwOqxe7-UarmX_woFry0qc56ZmdJwgf8hu3qRFWdSWua0ecnx0nOVJs93Uk-TlTdvO87eMjrDlPj_nRJwF1EkDwsGlZHkrRTIVILDkL2-4dFPz47btkKYgCqdJWKJWXUT8EpaSTQMaPbUpC_6v5Od4YGp0gJNwdbwOHyyJK7LU4D9xPYmzFlft942EUmp-bybQL1cp9821QZnyPARUDtauQVk3QQNPIXfKa8LRmBzAj7pbGCmK5C2D7DB0JjQggpKz7F5YtUEgcOVABSWIuUgTBegNzteSkN7_MByR90DEM1LVWEcPIoqs7Zz94bUAJls548Gvc9z_37sVdKvoRLU23yXJs2L7EiLYmCBjoHeNiS7rph9aIO5mysPEdhzPDJN3ientHt3z4Gq23d6JoBm0pkOOVwOOyS-4RpoBX80LGIthzmYi42_wy77C6w_XM-P8AH0AN2WuwkdZ3xS9PV441UtCKnKyelgMGVXDa_kQAws7f2pYvq3Xs_yT7QDghyDaLXdtsh7Mg--a_PZYQUUYLJJik-1XbGP4zoZfB6D1LWGl_hr3QzF_MQE-CLJcfIZDrpj5SQ";
  if (!token) return res.status(500).json({ error: 'Missing PRINTIFY_TOKEN' });
  try {
    const url = `https://api.printify.com/v1/catalog/blueprints/${req.params.id}.json`;
    const response = await got(url, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: 'json',
      timeout: { request: 10000 }
    });
    res.json(response.body);
  } catch (err) {
    const status = err.response?.statusCode || 500;
    res.status(status).json({ error: err.message || 'Upstream error' });
  }
});

router.get('/blueprints/:id/print_providers', async (req, res) => {
  const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6Ijg1MWYxNTg2ZDZmZWQ3YWFjYzBkN2JlYjAxOGU0YTc0MzUwODM5ZjZlMDE4ODlkN2FhOTIxOGNjNzJlYTFkMGQzMTZiMzVjMDkwZWQ5MzhlIiwiaWF0IjoxNzY3ODA0NjE5LjE2MDQyMSwibmJmIjoxNzY3ODA0NjE5LjE2MDQyMywiZXhwIjoxNzk5MzQwNjE5LjE1MTY4MSwic3ViIjoiMjU5NDc0NzgiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.IFAn5vhLVXW4zcmDkIfcqopTK_Nb1n-TP75khte3G8GBtu-sPu7j6V79G6HzDQ01n8HvLUNZ0YnJ3gKcVcBOrideMpw8iAXFRleRwOqxe7-UarmX_woFry0qc56ZmdJwgf8hu3qRFWdSWua0ecnx0nOVJs93Uk-TlTdvO87eMjrDlPj_nRJwF1EkDwsGlZHkrRTIVILDkL2-4dFPz47btkKYgCqdJWKJWXUT8EpaSTQMaPbUpC_6v5Od4YGp0gJNwdbwOHyyJK7LU4D9xPYmzFlft942EUmp-bybQL1cp9821QZnyPARUDtauQVk3QQNPIXfKa8LRmBzAj7pbGCmK5C2D7DB0JjQggpKz7F5YtUEgcOVABSWIuUgTBegNzteSkN7_MByR90DEM1LVWEcPIoqs7Zz94bUAJls548Gvc9z_37sVdKvoRLU23yXJs2L7EiLYmCBjoHeNiS7rph9aIO5mysPEdhzPDJN3ientHt3z4Gq23d6JoBm0pkOOVwOOyS-4RpoBX80LGIthzmYi42_wy77C6w_XM-P8AH0AN2WuwkdZ3xS9PV441UtCKnKyelgMGVXDa_kQAws7f2pYvq3Xs_yT7QDghyDaLXdtsh7Mg--a_PZYQUUYLJJik-1XbGP4zoZfB6D1LWGl_hr3QzF_MQE-CLJcfIZDrpj5SQ";
  if (!token) return res.status(500).json({ error: 'Missing PRINTIFY_TOKEN' });
  try {
    const url = `https://api.printify.com/v1/catalog/blueprints/${req.params.id}/print_providers.json`;
    const response = await got(url, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: 'json',
      timeout: { request: 10000 }
    });
    res.json(response.body);


    



  } catch (err) {
    const status = err.response?.statusCode || 500;
    res.status(status).json({ error: err.message || 'Upstream error' });
  }
});

router.get('/printproviders/:blueprintid',async(req,res)=>{
      const {blueprintid} = req.params
    
      const data = await fetch(`https://printify.com/product-catalog-service/api/v2/blueprints/${blueprintid}/print-providers?target_market=USA`, {
        "headers": {
          "accept": "application/json, text/plain, */*",
          "accept-language": "en-US,en;q=0.9,ar;q=0.8",
          "authorization": "Bearer eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJleHAiOjE3NjgxMTE4NjMsImRhdGEiOnsidXNlcl9pZCI6MjU5NDc0NzgsInBsYXRmb3JtX2JyYW5kIjoicHJpbnRpZnkifX0.RgAmq6N6cgodF8v_0J3n4QDC-K-ONemR-XOXWFeK_ug",
          "priority": "u=1, i",
          "sec-ch-ua": "\"Google Chrome\";v=\"143\", \"Chromium\";v=\"143\", \"Not A(Brand\";v=\"24\"",
          "sec-ch-ua-mobile": "?0",
          "sec-ch-ua-platform": "\"Windows\"",
          "sec-fetch-dest": "empty",
          "sec-fetch-mode": "cors",
          "sec-fetch-site": "same-origin",
          "x-ab-test-token": "92c996a2-9424-407c-ab82-1aaa7d6108c5",
          "x-pfy-currency": "USD"
        },
        "method": "GET",
        "mode": "cors"
      });
      const parseData = await data.json()
      // console.log(parseData);


    
      
      res.json(parseData)
})

router.get('/blueprints/:id/print_providers_with_shipping', async (req, res) => {
  const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6Ijg1MWYxNTg2ZDZmZWQ3YWFjYzBkN2JlYjAxOGU0YTc0MzUwODM5ZjZlMDE4ODlkN2FhOTIxOGNjNzJlYTFkMGQzMTZiMzVjMDkwZWQ5MzhlIiwiaWF0IjoxNzY3ODA0NjE5LjE2MDQyMSwibmJmIjoxNzY3ODA0NjE5LjE2MDQyMywiZXhwIjoxNzk5MzQwNjE5LjE1MTY4MSwic3ViIjoiMjU5NDc0NzgiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.IFAn5vhLVXW4zcmDkIfcqopTK_Nb1n-TP75khte3G8GBtu-sPu7j6V79G6HzDQ01n8HvLUNZ0YnJ3gKcVcBOrideMpw8iAXFRleRwOqxe7-UarmX_woFry0qc56ZmdJwgf8hu3qRFWdSWua0ecnx0nOVJs93Uk-TlTdvO87eMjrDlPj_nRJwF1EkDwsGlZHkrRTIVILDkL2-4dFPz47btkKYgCqdJWKJWXUT8EpaSTQMaPbUpC_6v5Od4YGp0gJNwdbwOHyyJK7LU4D9xPYmzFlft942EUmp-bybQL1cp9821QZnyPARUDtauQVk3QQNPIXfKa8LRmBzAj7pbGCmK5C2D7DB0JjQggpKz7F5YtUEgcOVABSWIuUgTBegNzteSkN7_MByR90DEM1LVWEcPIoqs7Zz94bUAJls548Gvc9z_37sVdKvoRLU23yXJs2L7EiLYmCBjoHeNiS7rph9aIO5mysPEdhzPDJN3ientHt3z4Gq23d6JoBm0pkOOVwOOyS-4RpoBX80LGIthzmYi42_wy77C6w_XM-P8AH0AN2WuwkdZ3xS9PV441UtCKnKyelgMGVXDa_kQAws7f2pYvq3Xs_yT7QDghyDaLXdtsh7Mg--a_PZYQUUYLJJik-1XbGP4zoZfB6D1LWGl_hr3QzF_MQE-CLJcfIZDrpj5SQ";
  if (!token) return res.status(500).json({ error: 'Missing PRINTIFY_TOKEN' });
  try {
    const url = `https://api.printify.com/v1/catalog/blueprints/${req.params.id}/print_providers.json`;
    const providersRes = await got(url, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } });
    const providers = Array.isArray(providersRes.body) ? providersRes.body : [];
    // console.log(providers);
    
    const results = await Promise.all(providers.map(async (pp) => {
      const baseV1 = `https://api.printify.com/v1/catalog/blueprints/${req.params.id}/print_providers/${pp.id}`;
      const baseV2 = `https://api.printify.com/v2/catalog/blueprints/${req.params.id}/print_providers/${pp.id}/shipping`;
      try {
        const providerRes = await got(`${baseV1}.json`, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } }).catch(() => ({ body: { variants: [] } }));
        const listRes = await got(`${baseV2}.json`, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } }).catch(() => ({ body: null }));
        const links = listRes.body?.links || {};

        // console.log(listRes.body);
        

        const names = Array.isArray(listRes.body?.data) ? listRes.body.data.map(m => m?.attributes?.name).filter(Boolean) : [];
        const available = new Set(names.map(n => String(n).toLowerCase()));
        Object.keys(links).forEach(k => available.add(String(k).toLowerCase()));
        const fetches = [];
        const keys = [];
        if (available.has('standard') && links.standard) { fetches.push(got(links.standard, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } }).catch(() => ({ body: null }))); keys.push('standard'); }
        if (available.has('priority') && links.priority) { fetches.push(got(links.priority, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } }).catch(() => ({ body: null }))); keys.push('priority'); }
        if (available.has('express')  && links.express)  { fetches.push(got(links.express,  { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } }).catch(() => ({ body: null }))); keys.push('express'); }
        if (available.has('economy')  && links.economy)  { fetches.push(got(links.economy,  { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } }).catch(() => ({ body: null }))); keys.push('economy'); }
        const shipBodies = await Promise.all(fetches);
        // console.log(shipBodies);
        const shipping = {};
        shipBodies.forEach((resp, i) => { shipping[keys[i]] = resp?.body || null; });
        // filter shipping to only current variants
        const allowed = new Set((providerRes.body?.variants || []).map(v => String(v.id ?? v.variant_id ?? v.variantId)));
        const filterOne = (obj) => {
          if (!obj || typeof obj !== 'object') return obj;
          const copy = { ...obj };
          if (Array.isArray(copy.variants)) copy.variants = copy.variants.filter(v => allowed.has(String(v.id ?? v.variant_id ?? v.variantId)));
          if (copy.variant_rates && typeof copy.variant_rates === 'object') {
            const fr = {};
            Object.keys(copy.variant_rates).forEach(k => { if (allowed.has(String(k))) fr[k] = copy.variant_rates[k]; });
            copy.variant_rates = fr;
          }
          if (Array.isArray(copy.items)) copy.items = copy.items.filter(it => allowed.has(String(it.variant_id ?? it.variantId ?? it.id)));
          return copy;
        };
        const filteredShipping = {};
        Object.keys(shipping).forEach(k => { filteredShipping[k] = filterOne(shipping[k]); });
        return { ...pp, variants: providerRes.body?.variants || [], shipping: filteredShipping };

      } catch (e) {
        return { ...pp, variants: [], shipping: {} };
      }
    }));
    // console.log(results);
    
    res.json(results);
  } catch (err) {
    const status = err.response?.statusCode || 500;
    res.status(status).json({ error: err.message || 'Upstream error' });
  }
});
router.get('/blueprints/:id/print_providers/:providerId/shipping', async (req, res) => {
  const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6Ijg1MWYxNTg2ZDZmZWQ3YWFjYzBkN2JlYjAxOGU0YTc0MzUwODM5ZjZlMDE4ODlkN2FhOTIxOGNjNzJlYTFkMGQzMTZiMzVjMDkwZWQ5MzhlIiwiaWF0IjoxNzY3ODA0NjE5LjE2MDQyMSwibmJmIjoxNzY3ODA0NjE5LjE2MDQyMywiZXhwIjoxNzk5MzQwNjE5LjE1MTY4MSwic3ViIjoiMjU5NDc0NzgiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.IFAn5vhLVXW4zcmDkIfcqopTK_Nb1n-TP75khte3G8GBtu-sPu7j6V79G6HzDQ01n8HvLUNZ0YnJ3gKcVcBOrideMpw8iAXFRleRwOqxe7-UarmX_woFry0qc56ZmdJwgf8hu3qRFWdSWua0ecnx0nOVJs93Uk-TlTdvO87eMjrDlPj_nRJwF1EkDwsGlZHkrRTIVILDkL2-4dFPz47btkKYgCqdJWKJWXUT8EpaSTQMaPbUpC_6v5Od4YGp0gJNwdbwOHyyJK7LU4D9xPYmzFlft942EUmp-bybQL1cp9821QZnyPARUDtauQVk3QQNPIXfKa8LRmBzAj7pbGCmK5C2D7DB0JjQggpKz7F5YtUEgcOVABSWIuUgTBegNzteSkN7_MByR90DEM1LVWEcPIoqs7Zz94bUAJls548Gvc9z_37sVdKvoRLU23yXJs2L7EiLYmCBjoHeNiS7rph9aIO5mysPEdhzPDJN3ientHt3z4Gq23d6JoBm0pkOOVwOOyS-4RpoBX80LGIthzmYi42_wy77C6w_XM-P8AH0AN2WuwkdZ3xS9PV441UtCKnKyelgMGVXDa_kQAws7f2pYvq3Xs_yT7QDghyDaLXdtsh7Mg--a_PZYQUUYLJJik-1XbGP4zoZfB6D1LWGl_hr3QzF_MQE-CLJcfIZDrpj5SQ";
  if (!token) return res.status(500).json({ error: 'Missing PRINTIFY_TOKEN' });
  try {
    const base = `https://api.printify.com/v2/catalog/blueprints/${req.params.id}/print_providers/${req.params.providerId}`;
    const providerRes = await got(`${base}.json`, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 10000 } }).catch(() => ({ body: { variants: [] } }));
    const listRes = await got(`${base}/shipping.json`, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 10000 } }).catch(() => ({ body: null }));
    const links = listRes.body?.links || {};
    const names = Array.isArray(listRes.body?.data) ? listRes.body.data.map(m => m?.attributes?.name).filter(Boolean) : [];
    const available = new Set(names.map(n => String(n).toLowerCase()));
    Object.keys(links).forEach(k => available.add(String(k).toLowerCase()));
    const out = {};
    if (available.has('standard') && links.standard) out.standard = (await got(links.standard, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 10000 } }).catch(() => ({ body: null })))?.body || null;
    if (available.has('priority') && links.priority) out.priority = (await got(links.priority, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 10000 } }).catch(() => ({ body: null })))?.body || null;
    if (available.has('express')  && links.express)  out.express  = (await got(links.express,  { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 10000 } }).catch(() => ({ body: null })))?.body || null;
    if (available.has('economy')  && links.economy)  out.economy  = (await got(links.economy,  { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 10000 } }).catch(() => ({ body: null })))?.body || null;
    const allowed = new Set((providerRes.body?.variants || []).map(v => String(v.id ?? v.variant_id ?? v.variantId)));
    const filterOne = (obj) => {
      if (!obj || typeof obj !== 'object') return obj;
      const copy = { ...obj };
      if (Array.isArray(copy.variants)) copy.variants = copy.variants.filter(v => allowed.has(String(v.id ?? v.variant_id ?? v.variantId)));
      if (copy.variant_rates && typeof copy.variant_rates === 'object') {
        const fr = {};
        Object.keys(copy.variant_rates).forEach(k => { if (allowed.has(String(k))) fr[k] = copy.variant_rates[k]; });
        copy.variant_rates = fr;
      }
      if (Array.isArray(copy.items)) copy.items = copy.items.filter(it => allowed.has(String(it.variant_id ?? it.variantId ?? it.id)));
      return copy;
    };
    const filtered = {};
    Object.keys(out).forEach(k => { filtered[k] = filterOne(out[k]); });
    res.json({ variants: providerRes.body?.variants || [], shipping: filtered });
  } catch (err) {
    const status = err.response?.statusCode || 500;
    res.status(status).json({ error: err.message || 'Upstream error' });
  }
});

// Variants list for a specific provider (v1)
router.get('/blueprints/:id/print_providers/:providerId/variants', async (req, res) => {
  const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6Ijg1MWYxNTg2ZDZmZWQ3YWFjYzBkN2JlYjAxOGU0YTc0MzUwODM5ZjZlMDE4ODlkN2FhOTIxOGNjNzJlYTFkMGQzMTZiMzVjMDkwZWQ5MzhlIiwiaWF0IjoxNzY3ODA0NjE5LjE2MDQyMSwibmJmIjoxNzY3ODA0NjE5LjE2MDQyMywiZXhwIjoxNzk5MzQwNjE5LjE1MTY4MSwic3ViIjoiMjU5NDc0NzgiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.IFAn5vhLVXW4zcmDkIfcqopTK_Nb1n-TP75khte3G8GBtu-sPu7j6V79G6HzDQ01n8HvLUNZ0YnJ3gKcVcBOrideMpw8iAXFRleRwOqxe7-UarmX_woFry0qc56ZmdJwgf8hu3qRFWdSWua0ecnx0nOVJs93Uk-TlTdvO87eMjrDlPj_nRJwF1EkDwsGlZHkrRTIVILDkL2-4dFPz47btkKYgCqdJWKJWXUT8EpaSTQMaPbUpC_6v5Od4YGp0gJNwdbwOHyyJK7LU4D9xPYmzFlft942EUmp-bybQL1cp9821QZnyPARUDtauQVk3QQNPIXfKa8LRmBzAj7pbGCmK5C2D7DB0JjQggpKz7F5YtUEgcOVABSWIuUgTBegNzteSkN7_MByR90DEM1LVWEcPIoqs7Zz94bUAJls548Gvc9z_37sVdKvoRLU23yXJs2L7EiLYmCBjoHeNiS7rph9aIO5mysPEdhzPDJN3ientHt3z4Gq23d6JoBm0pkOOVwOOyS-4RpoBX80LGIthzmYi42_wy77C6w_XM-P8AH0AN2WuwkdZ3xS9PV441UtCKnKyelgMGVXDa_kQAws7f2pYvq3Xs_yT7QDghyDaLXdtsh7Mg--a_PZYQUUYLJJik-1XbGP4zoZfB6D1LWGl_hr3QzF_MQE-CLJcfIZDrpj5SQ";
  if (!token) return res.status(500).json({ error: 'Missing PRINTIFY_TOKEN' });
  try {
    const { id, providerId } = req.params;
    const url = `https://api.printify.com/v1/catalog/blueprints/${id}/print_providers/${providerId}/variants.json`;
    const response = await got(url, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: 'json',
      timeout: { request: 15000 }
    });
    res.json(response.body);
  } catch (err) {
    const status = err.response?.statusCode || 500;
    res.status(status).json({ error: err.message || 'Upstream error' });
  }
});

// Variant print area for a specific variant (derived from variants.json)
// GET /api/printify/blueprints/:id/print_providers/:providerId/variants/:variantId/print_area
router.get('/blueprints/:id/print_providers/:providerId/variants/:variantId/print_area', async (req, res) => {
  const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6Ijg1MWYxNTg2ZDZmZWQ3YWFjYzBkN2JlYjAxOGU0YTc0MzUwODM5ZjZlMDE4ODlkN2FhOTIxOGNjNzJlYTFkMGQzMTZiMzVjMDkwZWQ5MzhlIiwiaWF0IjoxNzY3ODA0NjE5LjE2MDQyMSwibmJmIjoxNzY3ODA0NjE5LjE2MDQyMywiZXhwIjoxNzk5MzQwNjE5LjE1MTY4MSwic3ViIjoiMjU5NDc0NzgiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.IFAn5vhLVXW4zcmDkIfcqopTK_Nb1n-TP75khte3G8GBtu-sPu7j6V79G6HzDQ01n8HvLUNZ0YnJ3gKcVcBOrideMpw8iAXFRleRwOqxe7-UarmX_woFry0qc56ZmdJwgf8hu3qRFWdSWua0ecnx0nOVJs93Uk-TlTdvO87eMjrDlPj_nRJwF1EkDwsGlZHkrRTIVILDkL2-4dFPz47btkKYgCqdJWKJWXUT8EpaSTQMaPbUpC_6v5Od4YGp0gJNwdbwOHyyJK7LU4D9xPYmzFlft942EUmp-bybQL1cp9821QZnyPARUDtauQVk3QQNPIXfKa8LRmBzAj7pbGCmK5C2D7DB0JjQggpKz7F5YtUEgcOVABSWIuUgTBegNzteSkN7_MByR90DEM1LVWEcPIoqs7Zz94bUAJls548Gvc9z_37sVdKvoRLU23yXJs2L7EiLYmCBjoHeNiS7rph9aIO5mysPEdhzPDJN3ientHt3z4Gq23d6JoBm0pkOOVwOOyS-4RpoBX80LGIthzmYi42_wy77C6w_XM-P8AH0AN2WuwkdZ3xS9PV441UtCKnKyelgMGVXDa_kQAws7f2pYvq3Xs_yT7QDghyDaLXdtsh7Mg--a_PZYQUUYLJJik-1XbGP4zoZfB6D1LWGl_hr3QzF_MQE-CLJcfIZDrpj5SQ";
  if (!token) return res.status(500).json({ error: 'Missing PRINTIFY_TOKEN' });
  try {
    const { id, providerId, variantId } = req.params;
    const url = `https://api.printify.com/v1/catalog/blueprints/${id}/print_providers/${providerId}/variants.json`;
    const response = await got(url, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: 'json',
      timeout: { request: 15000 }
    });
    const variants = Array.isArray(response.body?.variants) ? response.body.variants
                   : Array.isArray(response.body?.data)     ? response.body.data
                   : Array.isArray(response.body)            ? response.body
                   : [];
    const v = variants.find(it => {
      const vid = String(it?.id ?? it?.variant_id ?? it?.variantId ?? '').trim();
      return vid === String(variantId);
    });

    // console.log(v);
    
    if (!v) return res.status(404).json({ error: 'Variant not found' });
    // Try to extract print area
    const areas = Array.isArray(v?.print_areas) ? v.print_areas
                : Array.isArray(v?.printAreas)  ? v.printAreas
                : v?.print_area ? [v.print_area]
                : [];
    const area = areas[0] || null;
    // Reference dimensions for normalization
    const refW = v?.template?.width || v?.image_width || v?.canvas_width || v?.print_area_template?.width || null;
    const refH = v?.template?.height || v?.image_height || v?.canvas_height || v?.print_area_template?.height || null;
    // Raw dimensions
    let aw = area?.width ?? area?.w ?? area?.size?.width ?? area?.attributes?.width ?? null;
    let ah = area?.height ?? area?.h ?? area?.size?.height ?? area?.attributes?.height ?? null;
    let ax = area?.x ?? area?.left ?? area?.attributes?.x ?? null;
    let ay = area?.y ?? area?.top ?? area?.attributes?.y ?? null;
    // Fallback: use placeholders (e.g., { position, width, height })
    const placeholders = Array.isArray(v?.placeholders) ? v.placeholders : [];
    const frontPh = placeholders.find(p => String(p?.position || '').toLowerCase() === 'front') || placeholders[0] || null;
    if ((!aw || !ah) && frontPh) {
      aw = frontPh?.width ?? aw;
      ah = frontPh?.height ?? ah;
    }
    // Ratios if possible
    const widthRatio  = (aw && refW) ? (Number(aw) / Number(refW)) : null;
    const heightRatio = (ah && refH) ? (Number(ah) / Number(refH)) : null;
    const xRatio      = (ax && refW) ? (Number(ax) / Number(refW)) : null;
    const yRatio      = (ay && refH) ? (Number(ay) / Number(refH)) : null;
    res.json({
      widthRatio,
      heightRatio,
      xRatio,
      yRatio,
      aspect: (aw && ah) ? (Number(aw) / Number(ah)) : null,
      placeholder: frontPh ? { position: frontPh.position, width: frontPh.width, height: frontPh.height } : null,
      raw: { area, ref: { width: refW, height: refH } }
    });
  } catch (err) {
    const status = err.response?.statusCode || 500;
    res.status(status).json({ error: err.message || 'Upstream error' });
  }
});

// Create product: 1) upload Cloudinary URL to Printify uploads 2) create product in shop
// POST /api/printify/create-product
// Body: {
//   image_url: string (Cloudinary URL),
//   blueprint_id: number,
//   print_provider_id: number,
//   variant_id: number,
//   transforms?: { x:number, y:number, scale:number, angle:number, pattern?: { spacing_x:number, spacing_y:number, scale:number, offset:number } },
//   shop_id?: number (default 25979918)
// }
router.post('/create-product', async (req, res) => {
  const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6Ijg1MWYxNTg2ZDZmZWQ3YWFjYzBkN2JlYjAxOGU0YTc0MzUwODM5ZjZlMDE4ODlkN2FhOTIxOGNjNzJlYTFkMGQzMTZiMzVjMDkwZWQ5MzhlIiwiaWF0IjoxNzY3ODA0NjE5LjE2MDQyMSwibmJmIjoxNzY3ODA0NjE5LjE2MDQyMywiZXhwIjoxNzk5MzQwNjE5LjE1MTY4MSwic3ViIjoiMjU5NDc0NzgiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.IFAn5vhLVXW4zcmDkIfcqopTK_Nb1n-TP75khte3G8GBtu-sPu7j6V79G6HzDQ01n8HvLUNZ0YnJ3gKcVcBOrideMpw8iAXFRleRwOqxe7-UarmX_woFry0qc56ZmdJwgf8hu3qRFWdSWua0ecnx0nOVJs93Uk-TlTdvO87eMjrDlPj_nRJwF1EkDwsGlZHkrRTIVILDkL2-4dFPz47btkKYgCqdJWKJWXUT8EpaSTQMaPbUpC_6v5Od4YGp0gJNwdbwOHyyJK7LU4D9xPYmzFlft942EUmp-bybQL1cp9821QZnyPARUDtauQVk3QQNPIXfKa8LRmBzAj7pbGCmK5C2D7DB0JjQggpKz7F5YtUEgcOVABSWIuUgTBegNzteSkN7_MByR90DEM1LVWEcPIoqs7Zz94bUAJls548Gvc9z_37sVdKvoRLU23yXJs2L7EiLYmCBjoHeNiS7rph9aIO5mysPEdhzPDJN3ientHt3z4Gq23d6JoBm0pkOOVwOOyS-4RpoBX80LGIthzmYi42_wy77C6w_XM-P8AH0AN2WuwkdZ3xS9PV441UtCKnKyelgMGVXDa_kQAws7f2pYvq3Xs_yT7QDghyDaLXdtsh7Mg--a_PZYQUUYLJJik-1XbGP4zoZfB6D1LWGl_hr3QzF_MQE-CLJcfIZDrpj5SQ";
  if (!token) return res.status(500).json({ error: 'Missing PRINTIFY_TOKEN' });
  try {
    const {
      image_url,
      blueprint_id,
      print_provider_id,
      variant_id,
      transforms = {},
      shop_id = 25979918
    } = req.body || {};
    if (!image_url || !blueprint_id || !print_provider_id || !variant_id) {
      return res.status(400).json({ error: 'image_url, blueprint_id, print_provider_id, variant_id are required' });
    }
    // 1) Upload image URL to Printify
    const fileName = (() => {
      try {
        const u = new URL(image_url);
        const name = u.pathname.split('/').filter(Boolean).pop();
        return name || 'design.png';
      } catch { return 'design.png'; }
    })();
    const uploadRes = await got.post('https://api.printify.com/v1/uploads/images.json', {
      headers: { Authorization: `Bearer ${token}` },
      responseType: 'json',
      json: { file_name: fileName, url: image_url }
    });
    const imageId = uploadRes.body?.id || uploadRes.body?.data?.id;
    console.log(uploadRes.body);
    if (!imageId) return res.status(502).json({ error: 'Failed to upload image to Printify' });

    // 2) Fetch blueprint for title/description defaults
    let title = '';
    let description = '';
    try {
      const bpRes = await got(`https://api.printify.com/v1/catalog/blueprints/${encodeURIComponent(blueprint_id)}.json`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: 'json'
      });
      title = bpRes.body?.title || '';
      description = bpRes.body?.description || '';
    } catch { /* ignore */ }

    // 3) Build product payload
    const x = Number(transforms?.x ?? 0.5);
    const y = Number(transforms?.y ?? 0.5);
    const scale = Number(transforms?.scale ?? 1);
    const angle = Number(transforms?.angle ?? 0);
    const pattern = {
      spacing_x: Number(transforms?.pattern?.spacing_x ?? 1),
      spacing_y: Number(transforms?.pattern?.spacing_y ?? 2),
      scale: Number(transforms?.pattern?.scale ?? 3),
      offset: Number(transforms?.pattern?.offset ?? 4),
      angle: Number(transforms?.pattern?.angle ?? transforms?.angle ?? 0)
    };
    const payload = {
      title,
      description,
      safety_information: undefined,
      blueprint_id: Number(blueprint_id),
      print_provider_id: Number(print_provider_id),
      variants: [{ id: Number(variant_id), price: 3000, is_enabled: true }],
      print_areas: [
        {
          variant_ids: [Number(variant_id)],
          placeholders: [
            {
              position: 'front',
              images: [
                { id: String(imageId), x, y, scale, angle, pattern }
              ]
            }
          ]
        }
      ]
    };

    // 4) Create product
    const createUrl = `https://api.printify.com/v1/shops/${encodeURIComponent(shop_id)}/products.json`;
    const createRes = await got.post(createUrl, {
      headers: { Authorization: `Bearer ${token}` },
      responseType: 'json',
      json: payload
    });
    const product = createRes.body || {};

    // 5) Update product price for the selected variant: new price = cost + $2
    let updated = null;
    let published = null;
    try {
      const productId = product?.id;
      const createdVariants = Array.isArray(product?.variants) ? product.variants : [];
      const targetVariant = createdVariants.find(v => String(v?.id) === String(variant_id));
      if (productId && targetVariant && typeof targetVariant.cost === 'number') {
        const costCents = Number(targetVariant.cost);
        const priceCents = costCents + 200; // +$2 margin
        const updateUrl = `https://api.printify.com/v1/shops/${encodeURIComponent(shop_id)}/products/${encodeURIComponent(productId)}.json`;
        const updatePayload = { variants: [{ id: Number(variant_id), price: priceCents }] };
        const updateRes = await got.put(updateUrl, {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'json',
          json: updatePayload
        });
        updated = updateRes.body || null;

        // 6) Publish product to the store
        const publishUrl = `https://api.printify.com/v1/shops/${encodeURIComponent(shop_id)}/products/${encodeURIComponent(productId)}/publish.json`;
        const publishPayload = {
          title: true,
          description: true,
          images: true,
          variants: true,
          tags: true,
          key_features: true,
          shipping_template: true
        };
        const publishRes = await got.post(publishUrl, {
          headers: { Authorization: `Bearer ${token}` },
          responseType: 'json',
          json: publishPayload
        });
        published = publishRes.body || null;
      }
    } catch (e) {
      // surface update failure but still return created product
      if (!updated) updated = { error: e.message || 'update_failed', details: e.response?.body };
      if (!published) published = { error: e.message || 'publish_failed', details: e.response?.body };
    }

    res.json({ upload: uploadRes.body, product, updated, published });
  } catch (err) {
    const status = err.response?.statusCode || 500;
    res.status(status).json({ error: err.message || 'Upstream error', details: err.response?.body });
  }
});
module.exports = router;



// New endpoint:
// GET /api/printify/blueprints/:id/print_providers/:providerId/shipping_filtered
// 1) Fetch v2 shipping listing to get method links
// 2) Fetch v1 variants list for the provider
// 3) For each available method, fetch its details and filter per-variant data
router.get('/blueprints/:id/print_providers/:providerId/shipping_filtered', async (req, res) => {
  const token = "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIzN2Q0YmQzMDM1ZmUxMWU5YTgwM2FiN2VlYjNjY2M5NyIsImp0aSI6Ijg1MWYxNTg2ZDZmZWQ3YWFjYzBkN2JlYjAxOGU0YTc0MzUwODM5ZjZlMDE4ODlkN2FhOTIxOGNjNzJlYTFkMGQzMTZiMzVjMDkwZWQ5MzhlIiwiaWF0IjoxNzY3ODA0NjE5LjE2MDQyMSwibmJmIjoxNzY3ODA0NjE5LjE2MDQyMywiZXhwIjoxNzk5MzQwNjE5LjE1MTY4MSwic3ViIjoiMjU5NDc0NzgiLCJzY29wZXMiOlsic2hvcHMubWFuYWdlIiwic2hvcHMucmVhZCIsImNhdGFsb2cucmVhZCIsIm9yZGVycy5yZWFkIiwib3JkZXJzLndyaXRlIiwicHJvZHVjdHMucmVhZCIsInByb2R1Y3RzLndyaXRlIiwid2ViaG9va3MucmVhZCIsIndlYmhvb2tzLndyaXRlIiwidXBsb2Fkcy5yZWFkIiwidXBsb2Fkcy53cml0ZSIsInByaW50X3Byb3ZpZGVycy5yZWFkIiwidXNlci5pbmZvIl19.IFAn5vhLVXW4zcmDkIfcqopTK_Nb1n-TP75khte3G8GBtu-sPu7j6V79G6HzDQ01n8HvLUNZ0YnJ3gKcVcBOrideMpw8iAXFRleRwOqxe7-UarmX_woFry0qc56ZmdJwgf8hu3qRFWdSWua0ecnx0nOVJs93Uk-TlTdvO87eMjrDlPj_nRJwF1EkDwsGlZHkrRTIVILDkL2-4dFPz47btkKYgCqdJWKJWXUT8EpaSTQMaPbUpC_6v5Od4YGp0gJNwdbwOHyyJK7LU4D9xPYmzFlft942EUmp-bybQL1cp9821QZnyPARUDtauQVk3QQNPIXfKa8LRmBzAj7pbGCmK5C2D7DB0JjQggpKz7F5YtUEgcOVABSWIuUgTBegNzteSkN7_MByR90DEM1LVWEcPIoqs7Zz94bUAJls548Gvc9z_37sVdKvoRLU23yXJs2L7EiLYmCBjoHeNiS7rph9aIO5mysPEdhzPDJN3ientHt3z4Gq23d6JoBm0pkOOVwOOyS-4RpoBX80LGIthzmYi42_wy77C6w_XM-P8AH0AN2WuwkdZ3xS9PV441UtCKnKyelgMGVXDa_kQAws7f2pYvq3Xs_yT7QDghyDaLXdtsh7Mg--a_PZYQUUYLJJik-1XbGP4zoZfB6D1LWGl_hr3QzF_MQE-CLJcfIZDrpj5SQ";
  if (!token) return res.status(500).json({ error: 'Missing PRINTIFY_TOKEN' });
  try {
    const { id, providerId } = req.params;
    const baseV2 = `https://api.printify.com/v2/catalog/blueprints/${id}/print_providers/${providerId}`;
    const baseV1 = `https://api.printify.com/v1/catalog/blueprints/${id}/print_providers/${providerId}`;
    // 1) shipping listing (v2)
    const listRes = await got(`${baseV2}/shipping.json`, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } });
    const links = listRes.body?.links || {};
    const methodNames = Array.isArray(listRes.body?.data)
      ? listRes.body.data.map(m => m?.attributes?.name).filter(Boolean)
      : Object.keys(links);
    // 2) variants (v1)
    const variantsRes = await got(`${baseV1}/variants.json`, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } });
    const variantArray = Array.isArray(variantsRes.body?.variants) ? variantsRes.body.variants
                        : Array.isArray(variantsRes.body?.data)     ? variantsRes.body.data
                        : Array.isArray(variantsRes.body)            ? variantsRes.body
                        : [];
    const allowed = new Set();
    for (const v of variantArray) {
      const vid = String(v?.id ?? v?.variant_id ?? v?.variantId ?? '').trim();
      if (vid) allowed.add(vid);
    }
    // 3) fetch each available method via provided link and filter per-variant data
    const result = {};
    for (const name of ['standard','priority','express','economy']) {
      const lower = name.toLowerCase();
      if (!methodNames.map(s => String(s).toLowerCase()).includes(lower)) continue;
      const url = links[lower];
      if (!url) continue;
      const mRes = await got(url, { headers: { Authorization: `Bearer ${token}` }, responseType: 'json', timeout: { request: 15000 } }).catch(() => ({ body: null }));
      const body = mRes.body || null;
      if (!body) { result[lower] = null; continue; }
      // filter body.data or other variant-based collections
      let filtered = body;
      if (Array.isArray(body.data)) {
        filtered = { ...body, data: body.data.filter(entry => {
          const vid = String(entry?.attributes?.variant_id ?? entry?.variant_id ?? entry?.variantId ?? entry?.id ?? '').trim();
          return vid && allowed.has(vid);
        }) };
      } else if (Array.isArray(body.variants)) {
        filtered = { ...body, variants: body.variants.filter(v => allowed.has(String(v.id ?? v.variant_id ?? v.variantId))) };
      } else if (Array.isArray(body.items)) {
        filtered = { ...body, items: body.items.filter(it => allowed.has(String(it.variant_id ?? it.variantId ?? it.id))) };
      }
      result[lower] = filtered;
    }
    res.json({ shipping: result, variantIds: Array.from(allowed) });
  } catch (err) {
    const status = err.response?.statusCode || 500;
    res.status(status).json({ error: err.message || 'Upstream error' });
  }
});

// /printproviders/:blueprintid Sample Response:
  // {
      //   "total": 11,
      //   "data": [
      //     {
      //       "id": 99,
      //       "min_price": 1121,
      //       "min_price_subscription": 869,
      //       "min_embroidery_price": null,
      //       "min_embroidery_subscription_price": null,
      //       "min_shipping": [
      //         {
      //           "method": "standard",
      //           "country": "United States",
      //           "rate_first": 475
      //         },
      //         {
      //           "method": "economy",
      //           "country": "United States",
      //           "rate_first": 399
      //         }
      //       ],
      //       "min_shipping_prices": {
      //         "standard": 475,
      //         "express": null,
      //         "economy": 399
      //       },
      //       "name": "Printify Choice",
      //       "bulk_discount_enabled": false,
      //       "average_business_days_in_production": 2,
      //       "print_position": [
      //         {
      //           "label": "Front side",
      //           "position": "front",
      //           "decoration_methods": [
      //             "dtg"
      //           ]
      //         },
      //         {
      //           "label": "Back side",
      //           "position": "back",
      //           "decoration_methods": [
      //             "dtg"
      //           ]
      //         }
      //       ],
      //       "location": {
      //         "country": "United States",
      //         "country_code": "US"
      //       },
      //       "scoring": {
      //         "generic_score": 8.862,
      //         "quality": 9,
      //         "production_speed": 0,
      //         "samples_and_shipping": 9.216,
      //         "courtesy": 10
      //       },
      //       "branding_features": [
      //         {
      //           "type": "inserts",
      //           "description": "Add a 6\" × 4\" (15.2cm × 10.1cm) insert card to show off your brand identity and leave a message to your customers. You can setup branding in store settings."
      //         },
      //         {
      //           "type": "gift_messages",
      //           "description": "Add a 6\" × 4\" (15.2cm × 10.1cm) insert card to show off your brand identity and leave a message to your customers. Available with stores connected to Etsy (from select print providers). You can setup branding in store settings."
      //         }
      //       ],
      //       "facilities": [
      //         {
      //           "id": 99,
      //           "country_label": "United States",
      //           "country_code": "US",
      //           "region_label": "USA",
      //           "region_code": "usa",
      //           "average_business_days_in_production": 2
      //         }
      //       ],
      //       "tags": [
      //         "Branded inserts",
      //         "Gift messages"
      //       ],
      //       "options": [
      //         {
      //           "type": "size",
      //           "items": [
      //             {
      //               "id": 14,
      //               "label": "S",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon",
      //                 "tiktok"
      //               ]
      //             },
      //             {
      //               "id": 15,
      //               "label": "M",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon",
      //                 "tiktok"
      //               ]
      //             },
      //             {
      //               "id": 16,
      //               "label": "L",
      //               "default": true,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon",
      //                 "tiktok"
      //               ]
      //             },
      //             {
      //               "id": 17,
      //               "label": "XL",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "tiktok",
      //                 "amazon"
      //               ]
      //             },
      //             {
      //               "id": 18,
      //               "label": "2XL",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "tiktok",
      //                 "amazon"
      //               ]
      //             }
      //           ]
      //         },
      //         {
      //           "type": "color",
      //           "items": [
      //             {
      //               "id": 629,
      //               "label": "Dark Grey Heather",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 43,
      //                 "color": "#444444",
      //                 "name": "Dark grey"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#1C1B1C",
      //                   "pattern": "5853fed0ce46f30f8328213c",
      //                   "rgb": "75, 79, 84"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 631,
      //               "label": "Athletic Heather",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 10,
      //                 "color": "#C0C0C0",
      //                 "name": "Light grey"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#C7C7C5",
      //                   "pattern": "5853fed0ce46f30f83282139",
      //                   "rgb": "177,179,182"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 635,
      //               "label": "Heather True Royal",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 41,
      //                 "color": "#00008B",
      //                 "name": "Dark blue"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#46599C",
      //                   "pattern": "5853fed1ce46f30f83282175",
      //                   "rgb": "43, 96, 164"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 873,
      //               "label": "Black",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "tiktok",
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 2,
      //                 "color": "#000000",
      //                 "name": "Black"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#000000",
      //                   "pattern": "5853fecdce46f30f832820ac",
      //                   "rgb": "5,5,5"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 874,
      //               "label": "White",
      //               "default": true,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "tiktok",
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 3,
      //                 "color": "#FFFFFF",
      //                 "name": "White"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#FFFFFF",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "249,249,249"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 877,
      //               "label": "Asphalt",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "tiktok",
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 43,
      //                 "color": "#444444",
      //                 "name": "Dark grey"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#525455",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "88,90,92"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 879,
      //               "label": "Silver",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "tiktok",
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 10,
      //                 "color": "#C0C0C0",
      //                 "name": "Light grey"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#D6D5D1",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "210,207,202"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 883,
      //               "label": "Navy",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "tiktok",
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 41,
      //                 "color": "#00008B",
      //                 "name": "Dark blue"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#1A1F35",
      //                   "pattern": "5853fecdce46f30f832820ac",
      //                   "rgb": "26,31,53"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 885,
      //               "label": "True Royal",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "tiktok",
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 41,
      //                 "color": "#00008B",
      //                 "name": "Dark blue"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#2B4DA4",
      //                   "pattern": "5853fecdce46f30f832820ac",
      //                   "rgb": "56,94,157"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 890,
      //               "label": "Baby Blue",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 39,
      //                 "color": "#ADD8E6",
      //                 "name": "Light blue"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#BFD2EB",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "188, 215, 242"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 894,
      //               "label": "Teal",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 34,
      //                 "color": "#90EE90",
      //                 "name": "Light green"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#4DCFC1",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "0,216,159"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 900,
      //               "label": "Kelly",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 35,
      //                 "color": "#008000",
      //                 "name": "Green"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#026539",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "0,122,83"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 904,
      //               "label": "Army",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 36,
      //                 "color": "#19543E",
      //                 "name": "Dark green"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#5C564A",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "88,88,79"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 906,
      //               "label": "Yellow",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [],
      //               "color_group": {
      //                 "id": 31,
      //                 "color": "#FFD300",
      //                 "name": "Yellow"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#FFFB81",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "255, 220, 76"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 908,
      //               "label": "Gold",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 30,
      //                 "color": "#FFA500",
      //                 "name": "Orange"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#FFB532",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "255,161,0"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 909,
      //               "label": "Orange",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 30,
      //                 "color": "#FFA500",
      //                 "name": "Orange"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#FE6933",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "255,110,63"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 916,
      //               "label": "Team Purple",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 25,
      //                 "color": "#800080",
      //                 "name": "Purple"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#3C1F66",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "52,29,84"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 921,
      //               "label": "Cardinal",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 18,
      //                 "color": "#800000",
      //                 "name": "Brown"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#742123",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "155,39,67"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 923,
      //               "label": "Red",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "tiktok",
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 28,
      //                 "color": "#FF0000",
      //                 "name": "Red"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#BA2326",
      //                   "pattern": "5853fecdce46f30f832820ac",
      //                   "rgb": "191,10,51"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 924,
      //               "label": "Berry",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 21,
      //                 "color": "#FF1694",
      //                 "name": "Pink"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#C13969",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "203,0,130"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 927,
      //               "label": "Pink",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 22,
      //                 "color": "#F3E6EF",
      //                 "name": "Light pink"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#FFCDCE",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "246,201,211"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 930,
      //               "label": "Soft Cream",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 16,
      //                 "color": "#FFEBCD",
      //                 "name": "Beige"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#F1DAB7",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "247, 238, 213"
      //                 }
      //               ]
      //             }
      //           ]
      //         }
      //       ],
      //       "decoration_methods": [
      //         "dtg"
      //       ],
      //       "eligibleSalesChannels": [
      //         "amazon",
      //         "tiktok"
      //       ],
      //       "regional_shipping": [],
      //       "cost_ranges_by_decoration_method_standard": {
      //         "dtg": {
      //           "min": 1121,
      //           "max": 1279
      //         }
      //       },
      //       "cost_ranges_by_decoration_method_subscription": {
      //         "dtg": {
      //           "min": 869,
      //           "max": 991
      //         }
      //       }
      //     },
      //     {
      //       "id": 61,
      //       "min_price": 2155,
      //       "min_price_subscription": 1670,
      //       "min_embroidery_price": null,
      //       "min_embroidery_subscription_price": null,
      //       "min_shipping": [
      //         {
      //           "method": "standard",
      //           "country": "United States",
      //           "rate_first": 475
      //         },
      //         {
      //           "method": "economy",
      //           "country": "United States",
      //           "rate_first": 429
      //         }
      //       ],
      //       "min_shipping_prices": {
      //         "standard": 475,
      //         "express": null,
      //         "economy": 429
      //       },
      //       "name": "Dimona Tee",
      //       "bulk_discount_enabled": true,
      //       "average_business_days_in_production": 2.4,
      //       "print_position": [
      //         {
      //           "label": "Front side",
      //           "position": "front",
      //           "decoration_methods": [
      //             "dtg"
      //           ]
      //         },
      //         {
      //           "label": "Back side",
      //           "position": "back",
      //           "decoration_methods": [
      //             "dtg"
      //           ]
      //         }
      //       ],
      //       "location": {
      //         "country": "United States",
      //         "country_code": "US"
      //       },
      //       "scoring": {
      //         "generic_score": 8.271,
      //         "quality": 9.527,
      //         "production_speed": 6.712,
      //         "samples_and_shipping": 9.101,
      //         "courtesy": 9.978
      //       },
      //       "branding_features": [
      //         {
      //           "type": "inserts",
      //           "description": "Add a 6\" × 4\" (15.2cm × 10.1cm) insert card to show off your brand identity and leave a message to your customers. You can setup branding in store settings."
      //         },
      //         {
      //           "type": "gift_messages",
      //           "description": "Add a 6\" × 4\" (15.2cm × 10.1cm) insert card to show off your brand identity and leave a message to your customers. Available with stores connected to Etsy (from select print providers). You can setup branding in store settings."
      //         }
      //       ],
      //       "facilities": [
      //         {
      //           "id": 155,
      //           "country_label": "United States",
      //           "country_code": "US",
      //           "region_label": "USA",
      //           "region_code": "usa",
      //           "average_business_days_in_production": 2.4
      //         },
      //         {
      //           "id": 270,
      //           "country_label": "United States",
      //           "country_code": "US",
      //           "region_label": "USA",
      //           "region_code": "usa",
      //           "average_business_days_in_production": 2.4
      //         }
      //       ],
      //       "tags": [
      //         "Branded inserts",
      //         "Gift messages"
      //       ],
      //       "options": [
      //         {
      //           "type": "size",
      //           "items": [
      //             {
      //               "id": 14,
      //               "label": "S",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ]
      //             },
      //             {
      //               "id": 15,
      //               "label": "M",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ]
      //             },
      //             {
      //               "id": 16,
      //               "label": "L",
      //               "default": true,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ]
      //             },
      //             {
      //               "id": 17,
      //               "label": "XL",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ]
      //             },
      //             {
      //               "id": 18,
      //               "label": "2XL",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ]
      //             }
      //           ]
      //         },
      //         {
      //           "type": "color",
      //           "items": [
      //             {
      //               "id": 631,
      //               "label": "Athletic Heather",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 10,
      //                 "color": "#C0C0C0",
      //                 "name": "Light grey"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#C7C7C5",
      //                   "pattern": "5853fed0ce46f30f83282139",
      //                   "rgb": "177,179,182"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 873,
      //               "label": "Black",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 2,
      //                 "color": "#000000",
      //                 "name": "Black"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#000000",
      //                   "pattern": "5853fecdce46f30f832820ac",
      //                   "rgb": "5,5,5"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 874,
      //               "label": "White",
      //               "default": true,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 3,
      //                 "color": "#FFFFFF",
      //                 "name": "White"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#FFFFFF",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "249,249,249"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 877,
      //               "label": "Asphalt",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 43,
      //                 "color": "#444444",
      //                 "name": "Dark grey"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#525455",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "88,90,92"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 879,
      //               "label": "Silver",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 10,
      //                 "color": "#C0C0C0",
      //                 "name": "Light grey"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#D6D5D1",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "210,207,202"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 883,
      //               "label": "Navy",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 41,
      //                 "color": "#00008B",
      //                 "name": "Dark blue"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#1A1F35",
      //                   "pattern": "5853fecdce46f30f832820ac",
      //                   "rgb": "26,31,53"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 885,
      //               "label": "True Royal",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 41,
      //                 "color": "#00008B",
      //                 "name": "Dark blue"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#2B4DA4",
      //                   "pattern": "5853fecdce46f30f832820ac",
      //                   "rgb": "56,94,157"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 890,
      //               "label": "Baby Blue",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 39,
      //                 "color": "#ADD8E6",
      //                 "name": "Light blue"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#BFD2EB",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "188, 215, 242"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 900,
      //               "label": "Kelly",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 35,
      //                 "color": "#008000",
      //                 "name": "Green"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#026539",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "0,122,83"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 908,
      //               "label": "Gold",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 30,
      //                 "color": "#FFA500",
      //                 "name": "Orange"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#FFB532",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "255,161,0"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 909,
      //               "label": "Orange",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 30,
      //                 "color": "#FFA500",
      //                 "name": "Orange"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#FE6933",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "255,110,63"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 916,
      //               "label": "Team Purple",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 25,
      //                 "color": "#800080",
      //                 "name": "Purple"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#3C1F66",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "52,29,84"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 919,
      //               "label": "Maroon",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 18,
      //                 "color": "#800000",
      //                 "name": "Brown"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#59242A",
      //                   "pattern": "5853fecdce46f30f832820ac",
      //                   "rgb": "98,21,44"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 923,
      //               "label": "Red",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 28,
      //                 "color": "#FF0000",
      //                 "name": "Red"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#BA2326",
      //                   "pattern": "5853fecdce46f30f832820ac",
      //                   "rgb": "191,10,51"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 924,
      //               "label": "Berry",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 21,
      //                 "color": "#FF1694",
      //                 "name": "Pink"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#C13969",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "203,0,130"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 930,
      //               "label": "Soft Cream",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 16,
      //                 "color": "#FFEBCD",
      //                 "name": "Beige"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#F1DAB7",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "247, 238, 213"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 933,
      //               "label": "Chocolate/Brown",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 18,
      //                 "color": "#800000",
      //                 "name": "Brown"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#302625",
      //                   "pattern": "5853fec7ce46f30f8328200a",
      //                   "rgb": "48,38,37"
      //                 }
      //               ]
      //             },
      //             {
      //               "id": 2331,
      //               "label": "Military Green",
      //               "default": false,
      //               "fulfillment": "locally_optimized",
      //               "regional_fulfillment": [],
      //               "eligibleSalesChannels": [
      //                 "amazon"
      //               ],
      //               "color_group": {
      //                 "id": 36,
      //                 "color": "#19543E",
      //                 "name": "Dark green"
      //               },
      //               "colors": [
      //                 {
      //                   "hex": "#515942",
      //                   "pattern": null,
      //                   "rgb": "96,112,94"
      //                 }
      //               ]
      //             }
      //           ]
      //         }
      //       ],
      //       "decoration_methods": [
      //         "dtg"
      //       ],
      //       "eligibleSalesChannels": [
      //         "amazon"
      //       ],
      //       "regional_shipping": [],
      //       "cost_ranges_by_decoration_method_standard": {
      //         "dtg": {
      //           "min": 2155,
      //           "max": 2452
      //         }
      //       },
      //       "cost_ranges_by_decoration_method_subscription": {
      //         "dtg": {
      //           "min": 1670,
      //           "max": 1901
      //         }
      //       }
      //     },
         
      //   ]
      // }