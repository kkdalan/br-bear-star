# 自然材質

這七張 1K JPG 色彩貼圖來自 [Poly Haven](https://polyhaven.com/)，依 [CC0](https://polyhaven.com/license) 提供。遊戲把檔案放在 `src/render/maps/`，建置時內嵌到瀏覽器版和單檔版，遊玩時不會向素材網站發出請求。

| 場景用途 | 原始素材 | 專案檔案 |
| --- | --- | --- |
| 草地與步道 | [grass_path_2](https://polyhaven.com/a/grass_path_2) | [grass_path_2.jpg](../src/render/maps/grass_path_2.jpg) |
| 海灘與海床 | [coast_sand_01](https://polyhaven.com/a/coast_sand_01) | [coast_sand_01.jpg](../src/render/maps/coast_sand_01.jpg) |
| 礫石和乾土 | [gravelly_sand](https://polyhaven.com/a/gravelly_sand) | [gravelly_sand.jpg](../src/render/maps/gravelly_sand.jpg) |
| 山壁與火山岩 | [rock_face_03](https://polyhaven.com/a/rock_face_03) | [rock_face_03.jpg](../src/render/maps/rock_face_03.jpg) |
| 棧道和木構件 | [brown_planks_03](https://polyhaven.com/a/brown_planks_03) | [brown_planks_03.jpg](../src/render/maps/brown_planks_03.jpg) |
| 樹皮 | [bark_willow_02](https://polyhaven.com/a/bark_willow_02) | [bark_willow_02.jpg](../src/render/maps/bark_willow_02.jpg) |
| 積雪 | [snow_02](https://polyhaven.com/a/snow_02) | [snow_02.jpg](../src/render/maps/snow_02.jpg) |

`src/render/surfaces.ts` 管理色彩空間、紋理平鋪與不同地貌的混合。風、雲、海水、火焰和光影由遊戲程式繪製。旅行明信片及[世界指南](world.md)中的實景圖取自遊戲。
