using MongoDB.Bson;
using MongoDB.Bson.Serialization;
using MongoDB.Bson.Serialization.Serializers;

namespace LSCSD.Domain.Serializers
{
    public class StringListSerializer : SerializerBase<List<string>>
    {
        public override List<string> Deserialize(BsonDeserializationContext context, BsonDeserializationArgs args)
        {
            var bsonReader = context.Reader;
            var list = new List<string>();

            var bsonType = bsonReader.GetCurrentBsonType();

            if (bsonType == BsonType.Array)
            {
                bsonReader.ReadStartArray();
                while (bsonReader.ReadBsonType() != BsonType.EndOfDocument)
                {
                    list.Add(bsonReader.ReadString());
                }
                bsonReader.ReadEndArray();
            }
            else if (bsonType == BsonType.String)
            {
                // Si es un solo string, agregarlo al array
                list.Add(bsonReader.ReadString());
            }

            return list;
        }

        public override void Serialize(BsonSerializationContext context, BsonSerializationArgs args, List<string> value)
        {
            var bsonWriter = context.Writer;
            bsonWriter.WriteStartArray();
            foreach (var item in value)
            {
                bsonWriter.WriteString(item);
            }
            bsonWriter.WriteEndArray();
        }
    }
}
