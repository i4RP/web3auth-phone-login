// IMP START - Quick Start
import { WALLET_CONNECTORS, WEB3AUTH_NETWORK } from "@web3auth/modal";
import { type Web3AuthContextConfig } from "@web3auth/modal/react";
// IMP END - Quick Start

// IMP START - Dashboard Registration
const clientId = import.meta.env.VITE_WEB3AUTH_CLIENT_ID;
// IMP END - Dashboard Registration

// IMP START - Instantiate SDK
const web3AuthContextConfig: Web3AuthContextConfig = {
  web3AuthOptions: {
    clientId,
    web3AuthNetwork: WEB3AUTH_NETWORK.SAPPHIRE_MAINNET,
    modalConfig: {
      connectors: {
        [WALLET_CONNECTORS.AUTH]: {
          label: "auth",
          loginMethods: {
            google: {
              name: "google login",
              showOnModal: false,
            },
            facebook: {
              name: "facebook login",
              showOnModal: false,
            },
            discord: {
              name: "discord login",
              showOnModal: false,
            },
            twitch: {
              name: "twitch login",
              showOnModal: false,
            },
            twitter: {
              name: "twitter login",
              showOnModal: false,
            },
            email_passwordless: {
              name: "email passwordless login",
              showOnModal: false,
            },
            sms_passwordless: {
              name: "sms passwordless login",
              showOnModal: true,
            },
            farcaster: {
              name: "farcaster login",
              showOnModal: false,
            },
            apple: {
              name: "apple login",
              showOnModal: false,
            },
            line: {
              name: "line login",
              showOnModal: false,
            },
            reddit: {
              name: "reddit login",
              showOnModal: false,
            },
            github: {
              name: "github login",
              showOnModal: false,
            },
            kakao: {
              name: "kakao login",
              showOnModal: false,
            },
            linkedin: {
              name: "linkedin login",
              showOnModal: false,
            },
          },
          showOnModal: true,
        }
      },
    },
  }
};
// IMP END - Instantiate SDK

export default web3AuthContextConfig;
