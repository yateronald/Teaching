// What the server answers when it refuses something, by code, in the reader's words.
//
// The API writes its messages in English. English readers get that sentence (it is
// often more precise); French readers get the French one here, and Hindi and Punjabi
// readers the translation of the English one (frontend/locales, like every text).
// A new code sent to learners needs its line here (errorText in copy.ts reads it).
import type { Lang } from '../types';

export const SERVER_ERRORS: Record<string, Record<Lang, string>> = {
  BAD_EMAIL: {
    en: 'Enter a valid email address.',
    fr: 'Saisissez une adresse email valide.',
  },
  EMAIL_DISPOSABLE: {
    en: 'Use a permanent email address: you will need it for your receipts and to recover your account.',
    fr: 'Utilisez une adresse email permanente : vous en aurez besoin pour vos reçus et pour retrouver votre compte.',
  },
  EMAIL_RELAY: {
    en: 'Use your real address, not a forwarding address.',
    fr: 'Utilisez votre vraie adresse, pas une adresse de transfert.',
  },
  EMAIL_NO_MAIL: {
    en: 'This address cannot receive emails. Check that it is written correctly.',
    fr: 'Cette adresse ne peut pas recevoir d’emails. Vérifiez qu’elle est bien écrite.',
  },
  BAD_NAME: {
    en: 'Enter your name.',
    fr: 'Saisissez votre nom.',
  },
  BAD_COUNTRY: {
    en: 'Choose your country.',
    fr: 'Choisissez votre pays.',
  },
  BAD_WHATSAPP: {
    en: 'Enter a valid WhatsApp number for the country you chose.',
    fr: 'Saisissez un numéro WhatsApp valide pour le pays choisi.',
  },
  WHATSAPP_COUNTRY_MISMATCH: {
    en: 'Your WhatsApp country code does not match the selected country.',
    fr: 'L’indicatif WhatsApp ne correspond pas au pays sélectionné.',
  },
  BAD_FRENCH_LEVEL: {
    en: 'Choose your current French level.',
    fr: 'Sélectionnez votre niveau de français actuel.',
  },
  TERMS_REQUIRED: {
    en: 'Please accept the terms and the privacy policy.',
    fr: 'Acceptez les conditions d’utilisation et la politique de confidentialité.',
  },
  PASSWORD_TOO_SHORT: {
    en: 'Use at least 10 characters.',
    fr: 'Utilisez au moins 10 caractères.',
  },
  PASSWORD_TOO_LONG: {
    en: 'Use at most 128 characters.',
    fr: 'Utilisez au plus 128 caractères.',
  },
  PASSWORD_TOO_SIMPLE: {
    en: 'This password is too easy to guess. Mix words, numbers or symbols.',
    fr: 'Ce mot de passe est trop facile à deviner. Mélangez mots, chiffres ou symboles.',
  },
  PASSWORD_BREACHED: {
    en: 'This password appeared in a data leak elsewhere. Choose another one.',
    fr: 'Ce mot de passe est apparu dans une fuite de données ailleurs. Choisissez-en un autre.',
  },
  CODE_WRONG: {
    en: 'This code is not right. Check the email and try again.',
    fr: 'Ce code n’est pas le bon. Vérifiez l’email et réessayez.',
  },
  CODE_OLD: {
    en: 'This code has expired. Ask for a new one.',
    fr: 'Ce code a expiré. Demandez-en un nouveau.',
  },
  CODE_EXPIRED: {
    en: 'This step has expired. Please start again.',
    fr: 'Cette étape a expiré. Recommencez.',
  },
  RENEWAL_EXPIRED: {
    en: 'This step has expired. Please sign in again.',
    fr: 'Cette étape a expiré. Connectez-vous à nouveau.',
  },
  PASSWORD_SAME: {
    en: 'Choose a password different from the one you have now.',
    fr: 'Choisissez un mot de passe différent de celui que vous avez aujourd’hui.',
  },
  CODE_LOCKED: {
    en: 'Too many wrong codes. Ask for a new one.',
    fr: 'Trop de codes erronés. Demandez-en un nouveau.',
  },
  MAIL_UNAVAILABLE: {
    en: 'We cannot send emails right now. Please try again later.',
    fr: 'Nous ne pouvons pas envoyer d’emails pour le moment. Réessayez plus tard.',
  },
  RESET_LIMIT: {
    en: 'You have already asked for 3 codes in the last hour. Use the latest one, or try again in an hour.',
    fr: 'Vous avez déjà demandé 3 codes en une heure. Utilisez le dernier reçu, ou réessayez dans une heure.',
  },
  CODE_USED: {
    en: 'This is already done. Please sign in.',
    fr: 'C’est déjà fait. Connectez-vous.',
  },
  LINK_EXPIRED: {
    en: 'This link has expired or was already used. Please sign in, or sign up again.',
    fr: 'Ce lien a expiré ou a déjà servi. Connectez-vous, ou inscrivez-vous à nouveau.',
  },
  EMAIL_TAKEN: {
    en: 'An account already uses this email. Please sign in.',
    fr: 'Un compte utilise déjà cette adresse. Connectez-vous.',
  },
  INVALID: {
    en: 'Email or password is incorrect.',
    fr: 'Email ou mot de passe incorrect.',
  },
  ACCOUNT_LOCKED: {
    en: 'Too many failed attempts. Please try again later.',
    fr: 'Trop de tentatives échouées. Réessayez plus tard.',
  },
  ACCOUNT_DISABLED: {
    en: 'Your account has been disabled. Please contact us.',
    fr: 'Ce compte est désactivé. Contactez-nous.',
  },
  NO_PLATFORM: {
    en: 'This account cannot sign in here. Please contact us.',
    fr: 'Ce compte ne peut pas se connecter ici. Contactez-nous.',
  },
  UNAVAILABLE: {
    en: 'Sign-in is temporarily unavailable. Please try again in a moment.',
    fr: 'La connexion est momentanément indisponible. Réessayez dans un instant.',
  },
  COMPANY_LINK_REQUIRED: {
    en: 'This account belongs to a company space. Ask your administrator or your manager for your company’s sign-in link.',
    fr: 'Ce compte appartient à un espace entreprise. Demandez à votre administrateur ou à votre responsable le lien de connexion de votre entreprise.',
  },
  ORG_SUSPENDED: {
    en: 'Your company’s account is disabled. Please contact your company manager.',
    fr: 'Le compte de votre entreprise est désactivé. Contactez son responsable.',
  },
  WEBSITE_ACCESS_OFF: {
    en: 'Your account is managed by your school or company. Online courses are not enabled for it yet.',
    fr: 'Votre compte est géré par votre école ou votre entreprise. Les cours en ligne ne sont pas encore activés pour lui.',
  },
  WRONG_PASSWORD: {
    en: 'Your current password is not right.',
    fr: 'Votre mot de passe actuel n’est pas le bon.',
  },
  SET_PASSWORD_FIRST: {
    en: 'Choose a password first, so you can still sign in without Google.',
    fr: 'Choisissez d’abord un mot de passe, pour pouvoir vous connecter sans Google.',
  },
  EXPIRED: {
    en: 'This step has expired. Please continue with Google again.',
    fr: 'Cette étape a expiré. Continuez avec Google à nouveau.',
  },
  BAD_INPUT: {
    en: 'Enter your email and your password.',
    fr: 'Saisissez votre email et votre mot de passe.',
  },
  FAILED: {
    en: 'Something went wrong. Please try again.',
    fr: 'Une erreur est survenue. Réessayez.',
  },
  NOT_READY: {
    en: 'Website accounts are not available yet.',
    fr: 'Les comptes ne sont pas encore disponibles.',
  },
  ALREADY_PREMIUM: {
    en: 'You already have Premium.',
    fr: 'Vous avez déjà Premium.',
  },
  COURSES_FREE: {
    en: 'All courses are currently free. Only the Exam Simulator needs a payment, when it is open for purchase.',
    fr: 'Tous les cours sont actuellement gratuits. Seul le Simulateur d’examen nécessite un paiement lorsqu’il est ouvert à l’achat.',
  },
  PLAN_COVERED: {
    en: 'You already have one part of Premium. Add the other one (Standard for the courses, or the Exam Simulator) and your plan becomes Premium.',
    fr: 'Vous avez déjà une partie de Premium. Ajoutez l’autre (Standard pour les cours, ou le Simulateur d’examen) et votre formule devient Premium.',
  },
  PLAN_CURRENT: {
    en: 'Your Standard and Exam Simulator plans already make Premium: extend one of them instead.',
    fr: 'Vos formules Standard et Simulateur d’examen forment déjà Premium. Prolongez plutôt l’une des deux.',
  },
  PLAN_INCLUDED: {
    en: 'Your plan already includes this.',
    fr: 'Votre formule inclut déjà cela.',
  },
  EXAM_SALES_OFF: {
    en: 'Online purchase of the Exam Simulator is currently paused. Request demo access or contact our team.',
    fr: 'L’achat en ligne du Simulateur d’examen est actuellement en pause. Demandez un accès démo ou contactez notre équipe.',
  },
  EXAM_PLAN_REQUIRED: {
    en: 'An Exam Simulator or Premium plan is required to open the Exam Portal.',
    fr: 'Un abonnement Simulateur d’examen ou Premium actif est requis pour ouvrir le portail d’examen.',
  },
  EXAM_ACCESS_EXPIRED: {
    en: 'Your Exam Simulator access has expired. Renew your plan to continue.',
    fr: 'Votre accès au Simulateur d’examen est arrivé à échéance. Renouvelez votre formule sur le site.',
  },
  CURRENCY_UNSUPPORTED: {
    en: 'Online payment in this currency is not enabled yet. Please contact our team or try again shortly.',
    fr: 'Le paiement en ligne dans cette devise n’est pas encore activé. Contactez notre équipe ou réessayez bientôt.',
  },
  SESSION_ENDED: {
    en: 'Your session has ended. Please sign in again.',
    fr: 'Votre session est terminée. Connectez-vous à nouveau.',
  },
  SIGN_IN: {
    en: 'Please sign in.',
    fr: 'Connectez-vous.',
  },
  SESSION_LIMIT: {
    en: 'Your Exam Simulator account is already open on 2 devices.',
    fr: 'Votre compte Simulateur d’examen est déjà ouvert sur 2 appareils.',
  },
  SESSION_TAKEOVER_BLOCKED: {
    en: 'This account has already signed out its other devices too many times today.',
    fr: 'Ce compte a déjà déconnecté ses autres appareils trop de fois aujourd’hui.',
  },
  NOT_FOUND: {
    en: 'This page or item does not exist any more.',
    fr: 'Cette page ou cet élément n’existe plus.',
  },
  BAD_ORIGIN: {
    en: 'This request was refused. Reload the page and try again.',
    fr: 'Cette demande a été refusée. Rechargez la page et réessayez.',
  },
  BAD_CONTENT_TYPE: {
    en: 'This request was refused. Reload the page and try again.',
    fr: 'Cette demande a été refusée. Rechargez la page et réessayez.',
  },
  PROVIDER: {
    en: 'The payment page could not be opened. Please try again in a moment.',
    fr: 'La page de paiement n’a pas pu s’ouvrir. Réessayez dans un instant.',
  },
  PAYMENTS_OFF: {
    en: 'Online payment is not available yet.',
    fr: 'Le paiement en ligne n’est pas encore disponible.',
  },
  RECURRING_UNSUPPORTED: {
    en: 'This plan cannot be paid online right now. Please choose another plan.',
    fr: 'Cette formule ne peut pas être payée en ligne pour le moment. Choisissez-en une autre.',
  },
  NO_OFFER: {
    en: 'This offer is not available.',
    fr: 'Cette offre n’est pas disponible.',
  },
  BAD_REF: {
    en: 'This payment reference is not valid.',
    fr: 'Cette référence de paiement n’est pas valide.',
  },
  NO_INVOICE: {
    en: 'This document could not be found.',
    fr: 'Ce document est introuvable.',
  },
  DOWNLOAD_WAIT: {
    en: 'Too many downloads. Please wait a few minutes and try again.',
    fr: 'Trop de téléchargements. Patientez quelques minutes avant de réessayer.',
  },
  RECEIPT_LATER: {
    en: 'This receipt cannot be prepared right now. Please try again in a moment.',
    fr: 'Ce reçu ne peut pas être préparé pour l’instant. Veuillez réessayer dans un instant.',
  },
  NO_SUBSCRIPTION: {
    en: 'You have no subscription to manage.',
    fr: 'Vous n’avez pas d’abonnement à gérer.',
  },
  ALREADY_SUBSCRIBED: {
    en: 'You already have this subscription.',
    fr: 'Vous avez déjà cet abonnement.',
  },
  COMPANY_ACCOUNT: {
    en: 'Your Premium is managed by your company.',
    fr: 'Votre Premium est géré par votre entreprise.',
  },
  STAFF: {
    en: 'Team accounts already have everything.',
    fr: 'Les comptes de l’équipe ont déjà accès à tout.',
  },
  EMAIL_UNVERIFIED: {
    en: 'Confirm your email first.',
    fr: 'Confirmez d’abord votre adresse email.',
  },
};
