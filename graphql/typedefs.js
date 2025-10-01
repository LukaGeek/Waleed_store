export const typeDefs = `#graphql
    type Card {
        id: String
        name: String
        image: String
        price: String
        type: String
        device: String
    }

    type Query {
        card(id: ID!): Card
        cards: [Card]
    }

    type Mutation{
        addCard(name: String, image: String, price: String, type: String, device: String): Card
        updateCard(id: ID!, name: String, image: String, price: String, type: String, device: String): Card
        deleteCard(id: ID!): Card
    }
`;
