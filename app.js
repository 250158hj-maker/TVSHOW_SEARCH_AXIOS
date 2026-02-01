const form = document.querySelector("#search-form");
const button = document.querySelector("#search-button");
const imgContainer = document.querySelector('#results');

/**
 * フォームの入力内容でTVmazeAPIを叩き番組検索
 * @param {event} event - Webページ更新を無効化するためのパラメータ
 */
const searchTVshow = async (event) => {
  event.preventDefault();
  const searchInputTerm = form.elements.query;
  try {
    const config = {
      params: {
        q: searchInputTerm.value,
      },
    };
    const response = await axios.get(
      "https://api.tvmaze.com/search/shows",
      config,
    );
    makeImages(response.data);
  } catch (err) {
    console.log(err);
  } finally {
    searchInputTerm.value = "";
  }
};

form.addEventListener("submit", (e) => {
    searchTVshow(e);
});

/**
 * 取得したTV番組のすべての画像を表示する
 * @param {Array} results - 取得したTV番組情報一覧
 */
const makeImages = (results) => {
  for (let result of results) {
    if (result.show.image) {
      const img = document.createElement("IMG");
      img.src = result.show.image.medium;
      imgContainer.append(img);
    }
  }
};
