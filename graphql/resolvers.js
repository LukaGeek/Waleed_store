export const resolvers = {
  Query: {
    cards: async (parent, args, context) => {
      return await context.prisma.card.findMany();
    },

    card: async (parent, args, context) => {
      const { id } = args;
      return await context.prisma.card.findUnique({
        where: { id },
      });
    },
  },

  Mutation: {
    addCard: async (parent, args, context) => {
      return await context.prisma.card.create({
        data: {
          name: args.name,
          image: args.image,
          price: args.price,
          type: args.type,
          device: args.device,
        },
      });
    },

    updateCard: async (parent, args, context) => {
      return await context.prisma.card.update({
        where: { id: args.id },
        data: {
          name: args.name,
          image: args.image,
          price: args.price,
          type: args.type,
          device: args.device,
        },
      });
    },

    deleteCard: async (parent, args, context) => {
      return await context.prisma.card.delete({
        where: { id: args.id },
      });
    },
  },
};
