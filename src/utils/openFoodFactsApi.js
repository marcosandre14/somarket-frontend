const OPEN_FOOD_FACTS_SEARCH_URL =
  "https://world.openfoodfacts.org/cgi/search.pl";
const OPEN_FOOD_FACTS_PRODUCT_URL =
  "https://world.openfoodfacts.org/api/v2/product";

export const API_ERROR_MESSAGE =
  "Desculpe, algo deu errado durante a solicitação. Pode haver um problema de conexão ou o servidor pode estar inativo. Por favor, tente novamente mais tarde.";

export const EMPTY_QUERY_ERROR_MESSAGE = "Por favor, insira uma palavra-chave";

function checkResponse(response) {
  if (!response.ok) {
    return Promise.reject(new Error(`Erro HTTP: ${response.status}`));
  }
  return response.json();
}

function normalizeProduct(product, index = 0) {
  const code = product.code || product._id || `off-${index}`;
  const name =
    product.product_name_pt ||
    product.product_name ||
    product.generic_name_pt ||
    product.generic_name ||
    "Produto sem nome";

  const brand = product.brands
    ? product.brands.split(",")[0].trim()
    : "Marca não especificada";

  const quantity = product.quantity || "";
  const imageUrl =
    product.image_front_small_url ||
    product.image_front_url ||
    product.image_url ||
    "";

  const nutriscore = product.nutriscore_grade
    ? product.nutriscore_grade.toUpperCase()
    : "";

  return {
    id: String(code),
    code: String(code),
    name,
    brand,
    quantity,
    imageUrl,
    nutriscore,
  };
}

/**
 * Pesquisa produtos na Open Food Facts por palavra-chave.
 * @param {string} query
 * @param {number} pageSize
 * @returns {Promise<Array>}
 */
export async function searchProducts(query, pageSize = 24) {
  const trimmedQuery = String(query || "").trim();

  if (!trimmedQuery) {
    return Promise.reject(new Error(EMPTY_QUERY_ERROR_MESSAGE));
  }

  const params = new URLSearchParams({
    search_terms: trimmedQuery,
    search_simple: "1",
    action: "process",
    json: "1",
    page_size: String(pageSize),
    fields:
      "code,_id,product_name,product_name_pt,generic_name,generic_name_pt,brands,quantity,image_front_small_url,image_front_url,image_url,nutriscore_grade",
  });

  const url = `${OPEN_FOOD_FACTS_SEARCH_URL}?${params.toString()}`;

  try {
    const data = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    }).then(checkResponse);

    const rawProducts = Array.isArray(data.products) ? data.products : [];
    return rawProducts
      .filter((item) => Boolean(item))
      .map((item, idx) => normalizeProduct(item, idx));
  } catch (error) {
    if (error.message === EMPTY_QUERY_ERROR_MESSAGE) {
      throw error;
    }
    throw new Error(API_ERROR_MESSAGE, { cause: error });
  }
}

/**
 * Consulta um produto específico pelo código de barras (EAN).
 * @param {string} barcode
 * @returns {Promise<Object|null>}
 */
export async function getProductByBarcode(barcode) {
  const cleanCode = String(barcode || "").trim();

  if (!cleanCode) {
    return Promise.reject(new Error(EMPTY_QUERY_ERROR_MESSAGE));
  }

  try {
    const data = await fetch(
      `${OPEN_FOOD_FACTS_PRODUCT_URL}/${encodeURIComponent(cleanCode)}.json`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
      },
    ).then(checkResponse);

    if (data.status !== 1 || !data.product) {
      return null;
    }

    return normalizeProduct(data.product, 0);
  } catch (error) {
    throw new Error(API_ERROR_MESSAGE, { cause: error });
  }
}
