using MongoDB.Bson.Serialization.Attributes;

namespace LSCSD.Domain.Entities
{
    public class NewsArticle : BaseEntity
    {
        [BsonElement("title")]
        public string Title { get; set; } = string.Empty;

        [BsonElement("subtitle")]
        public string? Subtitle { get; set; }

        [BsonElement("content")]
        public string Content { get; set; } = string.Empty;

        [BsonElement("summary")]
        public string Summary { get; set; } = string.Empty;

        [BsonElement("imageUrl")]
        public string? ImageUrl { get; set; }

        [BsonElement("category")]
        public string Category { get; set; } = string.Empty;

        [BsonElement("author")]
        public string Author { get; set; } = string.Empty;

        [BsonElement("publishDate")]
        public DateTime PublishDate { get; set; }

        [BsonElement("status")]
        public string Status { get; set; } = "Borrador";

        [BsonElement("featured")]
        public bool Featured { get; set; } = false;

        [BsonElement("tags")]
        public List<string> Tags { get; set; } = new List<string>();

        [BsonElement("views")]
        public int Views { get; set; } = 0;
    }
}
