# VolMy

VolMy is an Angular single-page application for volunteer fundraising and donor management. It includes public fundraising and product views and an administrative area for managing fundraisings and donors.

## Run locally

Install Node.js and npm, then install the project dependencies and start the development server:

```sh
npm install
npm start
```

Open [http://localhost:4200/](http://localhost:4200/). The administrative area is available at [http://localhost:4200/admin](http://localhost:4200/admin).

The application calls local REST APIs at `http://localhost:8080/fundraisings` and `http://localhost:8080/donors`. Start compatible backend services to use API-backed features. These URLs are currently defined in the shared fundraising and donor services.

## Build and test

```sh
npm run build
npm test
```

The production build is written to `dist/vol-my`. Tests run with Karma and Jasmine.

## Project structure

- `src/app/client/` — public-facing views.
- `src/app/admin/` — administrative workflows.
- `src/app/shared/` — shared services and types.

## Import summary

The administrative fundraising import displays progress while the [backend API](https://github.com/andreytkachuk31/vol-my-service) processes the uploaded spreadsheet. Once the API reports a successful import, the dialog displays its final counts for total records processed, successfully imported records, and failed records.

To see the summary:

1. Start the [backend API](http://github.com/andreytkachuk31/vol-my-service#run-locally) with the updated import response contract, then start this application as described above.
2. Open [http://localhost:4200/admin/fundraisings](http://localhost:4200/admin/fundraisings) and select **Import**.
3. Use the attachment button to select a backend-compatible `.xls` or `.xlsx` file, then select **Import**.
4. Wait for the import to complete successfully. The dialog shows the three counts returned by the final status response; select **Close** to return to the fundraising list.

If the status check fails, the dialog warns that the import may still be running or completed; verify the result before importing again.

The development harness files were kept locally and not committed, keeping the repository free of those files.
