"use client";
import { useState } from "react";
import { demoMode } from "@/lib/config";
import { formatDate, offers, offerStatus, todayInIndia, type Offer } from "@/lib/offers";
import { useHydrated } from "@/lib/store";

function OfferCard({ offer, status }: { offer: Offer; status: string }) {
  return (
    <article className="panel">
      <span className="badge">{status}</span>
      <h3>{offer.title}</h3>
      <p>{offer.covers}</p>
      <dl className="facts">
        <dt>Dates</dt>
        <dd>
          {formatDate(offer.start)} to {formatDate(offer.end)}
        </dd>
        <dt>Terms</dt>
        <dd>{offer.terms}</dd>
        <dt>How to claim</dt>
        <dd>{offer.claim}</dd>
      </dl>
    </article>
  );
}

const preview: Offer = {
  title: "Sample offer",
  start: "2027-01-01",
  end: "2027-01-07",
  covers: "A made-up offer used to preview the layout.",
  terms: "Sample terms. Not a real offer.",
  claim: "Not claimable.",
};

/** Status is worked out in the browser so a static page never keeps showing an old offer. */
export function OfferBoard({ archive = false }: { archive?: boolean }) {
  const hydrated = useHydrated();
  const [sample, setSample] = useState("");
  const today = hydrated ? todayInIndia(new Date()) : "";
  const current = today ? offers.filter((offer) => offerStatus(offer, today) !== "Ended") : [];
  const ended = today ? offers.filter((offer) => offerStatus(offer, today) === "Ended") : [];
  return (
    <div className="stack">
      {sample ? (
        <OfferCard offer={preview} status={`${sample} (preview only)`} />
      ) : current.length ? (
        current.map((offer) => (
          <OfferCard key={offer.title} offer={offer} status={offerStatus(offer, today)} />
        ))
      ) : (
        <div className="offer-empty">
          <h3>No live offer right now.</h3>
          <p>Follow the noticeboard for the next one.</p>
        </div>
      )}
      {archive && ended.length ? (
        <>
          <h2>Past offers</h2>
          {ended.map((offer) => (
            <OfferCard key={offer.title} offer={offer} status="Ended" />
          ))}
        </>
      ) : null}
      {archive && demoMode ? (
        <div className="field">
          <label htmlFor="offer-preview">Demo: preview an offer state</label>
          <select
            id="offer-preview"
            value={sample}
            onChange={(event) => setSample(event.target.value)}
          >
            <option value="">Real dates</option>
            <option value="Live">Live</option>
            <option value="Upcoming">Upcoming</option>
            <option value="Ended">Ended</option>
          </select>
        </div>
      ) : null}
    </div>
  );
}
