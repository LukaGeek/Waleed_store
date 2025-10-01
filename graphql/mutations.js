import { gql } from "@apollo/client";

export const ADD_CARD = gql`
  mutation AddCard(
    $name: String
    $image: String
    $price: String
    $type: String
    $device: String
  ) {
    addCard(
      name: $name
      image: $image
      price: $price
      type: $type
      device: $device
    ) {
      id
      name
      image
      price
      type
      device
    }
  }
`;

export const DELETE_CARD = gql`
  mutation DeleteCard($id: ID) {
    deleteCard(id: $id) {
      id
      name
      image
      price
      type
      device
    }
  }
`;

export const UPDATE_CARD = gql`
  mutation UpdateCard(
    $id: ID!
    $name: String
    $image: String
    $price: String
    $type: String
    $device: String
  ) {
    updateCard(
      id: $id
      name: $name
      image: $image
      price: $price
      type: $type
      device: $device
    ) {
      id
      name
      image
      price
      type
      device
    }
  }
`;
