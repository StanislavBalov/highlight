import type { IList } from "../App";
import { NewVideo, Video, PopularVideo } from "./Video";
import { NewArticle, Article, PopularArticle } from "./Article";

interface ListProps {
  list: IList[];
}

export const List = ({ list }: ListProps) => {
  const renderItem = (item: IList, index: number) => {
    const key = item.title || item.url || index;

    if (item.views < 100) {
      if (item.type === "video" && item.url) {
        return <NewVideo key={key} url={item.url} views={item.views} />;
      }
      if (item.type === "article" && item.title) {
        return <NewArticle key={key} title={item.title} views={item.views} />;
      }
    } else if (item.views > 1000) {
      if (item.type === "video" && item.url) {
        return <PopularVideo key={key} url={item.url} views={item.views} />;
      }
      if (item.type === "article" && item.title) {
        return <PopularArticle key={key} title={item.title} views={item.views} />;
      }
    } else {
      if (item.type === "video" && item.url) {
        return <Video key={key} url={item.url} views={item.views} />;
      }
      if (item.type === "article" && item.title) {
        return <Article key={key} title={item.title} views={item.views} />;
      }
    }

    return null;
  };

  return <>{list.map((item, index) => renderItem(item, index))}</>;
};
