import { graphql } from 'graphql';
import { makeExecutableSchema } from '@graphql-tools/schema';
import { typeDefs } from '../../src/graphql/schemas';
import { resolvers } from '../../src/graphql/resolvers/Query';

const schema = makeExecutableSchema({ typeDefs, resolvers });

describe('GraphQL Health Check', () => {
  it('should return "ok" from health query', async () => {
    const query = `
      query {
        health
      }
    `;

    const result = await graphql({
      schema,
      source: query
    });

    expect(result.errors).toBeUndefined();
    expect(result.data?.health).toBe('ok');
  });
});
