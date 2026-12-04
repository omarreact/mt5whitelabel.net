/*
 * Comparison table in a white rounded box that scrolls sideways on small screens.
 *
 *   comparisonTable({
 *     columns: ['MT4 White Label', 'MT4 Grey Label'],
 *     rows: [
 *       ['Server', 'Shared', 'Dedicated'],     // first cell is the row heading
 *       ['Admin rights', 'Basic', 'Extended'],
 *     ],
 *   })
 *
 *   tableSection({ eyebrow: 'Comparison', title, intro, table: { columns, rows }, outro })
 *     the table as a section of its own, with a centred heading and optional text under it.
 */
'use strict';

const { html, cls } = require('./html');
const { prose } = require('./parts');
const { sectionHeader } = require('./section');
const { makeId } = require('./ids');

const TABLE_CLASS = cls(
  'w-full min-w-[560px] border-collapse font-inter-tight text-left',
  // every cell
  '[&_:is(th,td)]:px-6 [&_:is(th,td)]:py-[18px] [&_:is(th,td)]:align-top [&_:is(th,td)]:text-tagline-1 [&_:is(th,td)]:text-secondary',
  'max-sm:[&_:is(th,td)]:px-4 max-sm:[&_:is(th,td)]:py-3.5 max-sm:[&_:is(th,td)]:text-tagline-2',
  // column headings, row headings, values and row lines
  '[&_thead_th]:text-heading-6 [&_thead_th]:font-medium [&_tbody_th]:font-medium [&_tbody_td]:text-secondary/60',
  '[&_tbody_tr]:border-t [&_tbody_tr]:border-t-stroke-3',
);

function comparisonTable({ columns, rows, label = 'Comparison table' }) {
  return html`<div
    aria-label="${label}"
    class="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ns-green rounded-3xl bg-white"
    data-ns-animate="true"
    role="region"
    tabindex="0"
  >
    <table class="${TABLE_CLASS}">
      <thead>
        <tr>
          <td></td>
          ${columns.map((column) => html`<th scope="col">${column}</th>`)}
        </tr>
      </thead>
      <tbody>
        ${rows.map(
          ([heading, ...values]) =>
            html`<tr>
              <th scope="row">${heading}</th>
              ${values.map((value) => html`<td>${value}</td>`)}
            </tr>`,
        )}
      </tbody>
    </table>
  </div>`;
}

function tableSection({ eyebrow = 'Comparison', title, intro, table, outro }) {
  const id = makeId(title);
  return html`<section aria-labelledby="${id}" class="pt-[80px] pb-[80px] xl:pt-[100px] xl:pb-[100px]">
    <div class="main-container">
      ${sectionHeader({ id, eyebrow, title, intro: intro && prose(intro) })}
      <div class="space-y-10">
        ${comparisonTable(table)}
        ${outro && html`<div class="mx-auto max-w-[758px] space-y-4 text-center">${prose(outro)}</div>`}
      </div>
    </div>
  </section>`;
}

module.exports = { comparisonTable, tableSection };
