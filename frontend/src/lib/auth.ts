import type { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcrypt"
import { getDynamoClient, TABLE_NAME } from "./dynamodb"
import { QueryCommand } from "@aws-sdk/lib-dynamodb"
import { DynamoSellerItem } from "./dynamodb-schemas"

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          const dynamoClient = getDynamoClient()

          // Query seller by email using GSI1
          const command = new QueryCommand({
            TableName: TABLE_NAME,
            IndexName: "GSI1",
            KeyConditionExpression: "GSI1PK = :email",
            ExpressionAttributeValues: {
              ":email": `SELLER_EMAIL#${credentials.email}`,
            },
          })

          const result = await dynamoClient.send(command)

          if (!result.Items || result.Items.length === 0) {
            console.log("No seller found with email:", credentials.email)
            return null
          }

          const seller = result.Items[0] as DynamoSellerItem

          // Verify password
          const isValidPassword = await bcrypt.compare(credentials.password, seller.HashedPassword)

          if (!isValidPassword) {
            console.log("Invalid password for seller:", credentials.email)
            return null
          }

          // Return user object
          return {
            id: seller.SellerId,
            name: seller.SellerDisplayName,
            email: seller.Email,
          }
        } catch (error) {
          console.error("Authentication error:", error)
          return null
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
      }
      return session
    },
  },
  pages: {
    signIn: "/seller/login",
  },
}
